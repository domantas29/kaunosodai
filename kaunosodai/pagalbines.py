import re

def iterpia_failus_nuorodas(formsets):
    from .models import pastraipa
    for formset in formsets:

            if formset.model == pastraipa:

                for p in formset.save(commit=False):

                    failai=p.failai.all()
                    nuorodos=p.nuorodos.all()

                    for f in failai:
                        tekstas=f.tekstas
                        p.pastraipa=re.sub(tekstas,f"<a class='nuorodos' href='{f.failas.url}'>{tekstas}</a>" ,p.pastraipa)

                    for n in nuorodos:
                        tekstas=n.tekstas
                        p.pastraipa=re.sub(tekstas,f"<a class='nuorodos' href='{n.nuoroda}'>{tekstas}</a>" ,p.pastraipa)
                    
                    p.save()

def suskaiciuoja_nuotraukas(formsets):
    from .models import nuotrauka
    for formset in formsets:
        if formset.model == nuotrauka:
             return len(formset.save(commit=False))

def skiltis(skiltis, form):
    naujiena=form.instance
    naujiena.skiltis=skiltis
    naujiena.save()

def prideda_skilties_ir_naujienos_dalykus(obj, dict):
    try:
        santraukos_obj = obj.santrauka
        dict["santrauka"]=santraukos_obj.santrauka
    except:
        pass

    if nuotraukos := obj.nuotraukos.filter(pagrindine=True):
        nuotrauka=nuotraukos.first()
        dict["nuotrauka"]=nuotrauka.failas.url
    elif nuotraukos := obj.nuotraukos.all():
        nuotrauka=nuotraukos.first()
        dict["nuotrauka"]=nuotrauka.failas.url
    return dict

def prideda_naujienos_dalykus(obj,dict):
    if pastraipu_obj := obj.pastraipos.all():
        pastraipos=[pastraipa.pastraipa for pastraipa in pastraipu_obj]
        dict["pastraipos"]=pastraipos

    if nuotrauku_obj := obj.nuotraukos.all():
        nuotrauku_url=[nuotrauka.failas.url for nuotrauka in nuotrauku_obj]
        dict["nuotraukos"]=nuotrauku_url
    
    dict["galerija"]=obj.galerija
    return dict

def naujausios_pop_naujienos():
    from .models import naujiena
    try:
         naujos_naujienos=list(naujiena.objects.order_by("-id").all()[:20])
         naujausios_naujienos=naujos_naujienos[:7]
         pop_naujienos=sorted(naujos_naujienos, key=lambda n: n.perziuros, reverse=True)[:7]
         return { "naujausios_naujienos":[naujiena.convert("pop_naujausios") for naujiena in naujausios_naujienos],
              "pop_naujienos":[naujiena.convert("pop_naujausios") for naujiena in pop_naujienos], }
    except:
         return None