from django.shortcuts import render, redirect
from django.http import HttpResponse, JsonResponse, FileResponse

from django.conf import settings
from .models import naujiena, failas, User, uzduotas_klausimas
from django_ratelimit.decorators import ratelimit
from .pagalbines import naujausios_pop_naujienos
from django.contrib.auth import login, logout, authenticate
from django.urls import reverse
from django.core.mail import send_mail
from django.contrib.auth.tokens import default_token_generator
from django.utils.http import  urlsafe_base64_decode
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes
# Create your views here.

def index(request):
    return render(request, "index.html")

@ratelimit(key="ip", rate="30/m", method="GET")
def skiltis (request, skiltis):
        try:
            naujienos=naujiena.objects.filter(skiltis=skiltis).order_by("-id")
            if not naujienos:
                raise Exception
            dict={"naujienos":[naujiena.convert("skiltis") for naujiena in naujienos]}
            try:
                dict.update(naujausios_pop_naujienos())
            except:
                 pass
            return render(request,"skiltis.html", dict)
        except:
            return render(request, "failed.html", {"zinute":"Skiltis nerasta"})

@ratelimit(key="ip", rate="30/m", method="GET")
def naujiena_ (request, id):
        try:
            naujiena_=naujiena.objects.get(id=id)
            if naujiena_.skiltis=="teises_aktai" and ( not request.user.is_active or not request.user.has_perm("kaunosodai.teises_aktai")):
                if request.user.is_active and not request.user.has_perm("kaunosodai.teises_aktai") and request.user.is_authenticated:
                    return render(request, "failed.html", {"zinute":"Jūsų prieiga prie teisės aktų dar nepatvirtinta", "mygtukas":"Grįžti"})
                naujienos_path=f"/naujiena/{naujiena_.id}"
                return redirect(reverse("prisijungimas", args=[naujienos_path]))
            if naujiena_.skiltis=="teises_aktai" or naujiena_.skiltis=="spaudoje":
                try:
                    if failai :=naujiena_.failai.all():
                        failo_path=failai.first().failas.path
                        naujiena_.perziuros+=1
                        naujiena_.save()
                        return FileResponse(open(failo_path, 'rb'))
                    else:
                        nuoroda=naujiena_.nuorodos.first().nuoroda
                        naujiena_.perziuros+=1
                        naujiena_.save()
                        return redirect(nuoroda)
                except:
                    return render(request, "failed.html", {"zinute":"Naujiena nerasta"})
                            
            dict={"naujiena":naujiena_.convert("naujiena")}
            dict.update(naujausios_pop_naujienos())
            naujiena_.perziuros+=1
            naujiena_.save()
            return render(request, "naujiena.html", dict)
        except:
            return render(request, "failed.html", {"zinute":"Naujiena nerasta"})

@ratelimit(key="ip", rate="30/m", method="GET")
def foto_galerija(request):
    dict={"naujienos":[]}
    naujienos=naujiena.objects.filter(galerija=True)
    for n in naujienos:
        dict2=n.convert("foto")
        nuotraukos=n.nuotraukos.all()[:3]
        dict2["nuotraukos"]=[ n.failas.url for n in nuotraukos]
        dict["naujienos"].append(dict2)
    return render(request, "foto_galerija.html", dict)

@ratelimit(key="ip", rate="30/m", method="GET")
def dokumentai(request):
    dict={}
    tipai=["kreipimasis", "teises_aktas","kita"]
    for tipas in tipai:
        failu_obj=failas.objects.filter(tipas=tipas).order_by("-id")
        failai=[f.convert() for f in failu_obj]
        dict[tipas]=failai
    
    failu_obj=failas.objects.all().order_by("-id")
    failai=[f.convert() for f in failu_obj]
    dict["visi"]=failai
    return render(request, "dokumentai.html", dict)

@ratelimit(key="ip", rate="30/m", method="GET")
def apie_mus(request):
    return render(request, "apiemus.html")


@ratelimit(key="ip", rate="30/m", method="GET")
def galerija(request, id):
    if naujienos := naujiena.objects.get(id=id):
        if nuotrauku_obj := naujienos.nuotraukos.all():
            nuotraukos=[n.failas.url for n in nuotrauku_obj]
            return render(request, "galerija.html", {"nuotraukos":nuotraukos})   
    return render(request, "failed.html", {"zinute":"Naujiena nerasta"})         


@ratelimit(key="ip", rate="30/m", method="POST")
def registracija(request):
    if request.method=="POST":
        try:
            pastas = request.POST.get("pastas")
            slaptazodis=request.POST.get("slaptazodis")
            slaptazodis2=request.POST.get("slaptazodis2")
            if slaptazodis != slaptazodis2:
                return render(request, "failed.html", {"zinute":"Slaptažodžiai nesutampa", "mygtukas":"Grįžti"})
            bendrija=request.POST.get("bendrija")
            if User.objects.filter(email=pastas).exists():
                return render(request, "failed.html", {"zinute":"Vartotojas su tokiu el. paštu jau yra", "mygtukas":"Grįžti", "link":None})
            user = User.objects.create_user(username=pastas, email=pastas, password=slaptazodis, bendrija=bendrija)
            user.is_active = False
            user.save()
            token = default_token_generator.make_token(user)
            uidb64 = urlsafe_base64_encode(force_bytes(user.pk))
            link=request.build_absolute_uri(f"/patvirtinimas/{uidb64}/{token}/")
            message=f"Paspauskite šią nuorodą ir patvirtinkite savo el. pašto adresą:{link}"
            print(message)
            send_mail(
                subject='Patvirtinkite savo el. pašto adresą',
                message=message,
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[user.email],
                fail_silently=True,
            )
            return render(request, "failed.html", {"zinute":"Gavote nuorodą savo elektroniniame pašte, paspauskite ją ir patvirtinkite savo el. paštą, jei negavote bandykite dar kartą", "mygtukas":"Grįžti"})  
        except:
            return render(request, "failed.html", {"zinute":"Bandykite dar kartą", "mygtukas":"Grįžti"})  
    return render(request, "registracija.html")

@ratelimit(key="ip", rate="30/m", method="GET")
def pasto_patvirtinimas(request, uidb64, token):
    token=token[:-1]
    try:
        uid = urlsafe_base64_decode(uidb64).decode()
        user = User.objects.get(pk=uid)
    except:
        return render(request, "failed.html", {"zinute":"Neteisingi duomenys"})

    if user and default_token_generator.check_token(user, token):
        user.is_active = True
        user.save()
        login(request, user)
        return render(request, "failed.html", {"zinute":"El. pašto adresas patvirtintas, dabar galite užduoti klausimus. Kai administratorius jums suteiks prieigą matyti teisės aktus gausite pranešimą savo el. pašte."})
    else:
        return render(request, "failed.html", {"zinute":"Neteisingi duomenys"})

@ratelimit(key="ip", rate="30/m", method="POST")
def prisijungimas(request, path=None):
    if request.method=="POST":
        pastas=request.POST.get("pastas")
        slaptazodis=request.POST.get("slaptazodis")
        print(slaptazodis)
        try:
            user = User.objects.get(email=pastas)
            user_active= authenticate(request, username=pastas, password=slaptazodis)
            if user_active is None:
                return render(request, "failed.html", {"zinute":"Dar nepatvirtinote savo El. pašto adreso arba administratorius išjungė jūsų paskyrą, todėl negalite prisijungti", "mygtukas":"Grįžti"})
            login(request, user_active)
            if path is None:
                return redirect('/renginiai')
            else:
                return redirect(path)
        except:
            return render(request, "failed.html", {"zinute":"Neteisingi prisiungimo duomenys", "mygtukas":"Grįžti"})
    return render(request, "prisijungimas.html")

@ratelimit(key="ip", rate="30/m", method="GET")
def atsijungimas(request):
    logout(request)
    return redirect("/")

@ratelimit(key="ip", rate="10/m", method="POST")
def klausimo_uzdavimas(request):
    if request.user.is_authenticated and request.user.is_active:
        if request.method=="POST":
            klausimas=request.POST.get("klausimas")
            klausimo_obj=uzduotas_klausimas(tekstas=klausimas, vartotojas=request.user)
            klausimo_obj.save()
            return render(request, "failed.html", {"zinute":"Ačiū už klausimą, atsakymą gausite artimiausiomis dienomis", "mygtukas":"Grįžti"})
        return render(request, "uzduoti_klausima.html")
    return redirect(reverse("prisijungimas", args=["/uzduoti_klausima"]))


@ratelimit(key="ip", rate="10/m", method="POST")
def pamirstas_slaptazodis(request):
    if request.method=="POST":
        pastas=request.POST.get("pastas")
        if User.objects.filter(email=pastas).exists():
            user=User.objects.get(email=pastas)
            token = default_token_generator.make_token(user)
            uidb64 = urlsafe_base64_encode(force_bytes(user.pk))
            link=request.build_absolute_uri(f"/naujas_slaptazodis/{uidb64}/{token}/")
            message=f"Paspauskite šią nuorodą ir pasikeiskite savo slaptažodį:{link}"
            send_mail(
            subject='Slaptažodžio keitimas',
            message=message,
            from_email=settings.EMAIL_HOST_USER,
            recipient_list=[pastas],
            fail_silently=True,
            )
        return render(request, "failed.html", {"zinute":"Gavote nuorodą savo elektroniniame pašte, paspauskite ją ir pasikeiskite slaptažodį, jei negavote bandykite dar kartą", "mygtukas":"Grįžti"})
    return render(request, "naujas_slaptazodis.html")


@ratelimit(key="ip", rate="10/m", method="POST")
def slaptazodzio_keitimas(request, uidb64, token):
    token=token[:-1]
    try:
        uid = urlsafe_base64_decode(uidb64).decode()
        user = User.objects.get(pk=uid)

    except:
        return render(request, "failed.html", {"zinute":"Neteisingi duomenys"})
    print(user)
    if user is not None and default_token_generator.check_token(user, token):
        if request.method=="POST":
            slaptazodis=request.POST.get("slaptazodis")
            slaptazodis2=request.POST.get("slaptazodis2")
            if slaptazodis != slaptazodis2:
                return render(request, "failed.html", {"zinute":"Skirtingi slaptažodžiai", "mygtukas":"Grįžti"})
            user.set_password(slaptazodis)
            user.save()
            return render(request, "failed.html", {"zinute":"Slaptažodis pakeistas"})
        
        return render(request, "naujas_slaptazodis2.html")
    return render(request, "failed.html", {"zinute":"Neteisingi duomenys"})



@ratelimit(key="ip", rate="30/m", method="GET")
def failai (request, filename):
    filepath=f"failai/{filename}"
    try:
        if failas.objects.filter(failas=filepath, tipas="teises_aktas").exists() and (not request.user.has_perm("kaunosodai.teises_aktai") or not request.user.is_active):
            if request.user.is_active and not request.user.has_perm("kaunosodai.teises_aktai") and request.user.is_authenticated:
                    return render(request, "failed.html", {"zinute":"Jūsų prieiga prie teisės aktų dar nepatvirtinta", "mygtukas":"Grįžti"})
            return redirect(reverse("prisijungimas", args=[f"media/{filepath}"]))
        return FileResponse(open(f"media/{filepath}", 'rb'))
    except:
        return render(request, "failed.html", {"zinute":"Failas nerastas"})