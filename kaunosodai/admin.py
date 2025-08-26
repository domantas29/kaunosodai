from django.contrib import admin
from .models import renginys, pranesimas, klausimas, spaudoje, teises_aktas, pastraipa, nuoroda, failas, nuotrauka
from .models import santrauka, spaudos_nuoroda, spaudos_failas, teises_akto_failas, uzduotas_klausimas
import nested_admin
from django.conf import settings
from .pagalbines import *
from .forms import pastraipa_form
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DefaultUserAdmin
from django.contrib.auth import get_user_model
from django.utils.translation import gettext_lazy as _
from django import forms
from django.contrib.auth.models import Permission
from django.core.mail import send_mail

User = get_user_model()


class UserChangeForm(forms.ModelForm):
    teises_aktai = forms.BooleanField(
        label="Gali matyti teisės aktus",
        required=False,
        help_text="Leidžia vartotojui matyti teisės aktus"
    )

    class Meta:
        model = User
        fields = '__all__'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if self.instance.pk:
            self.fields['teises_aktai'].initial = self.instance.has_perm('kaunosodai.teises_aktai')

    def save(self, commit=True):
        return super().save(commit=commit)

@admin.register(User)
class UserAdmin(DefaultUserAdmin):
    form = UserChangeForm
    fieldsets = (
        (None, {'fields': ('username',)}),
        (_('Personal info'), {'fields': ('email', 'bendrija')}),
        (_('Permissions'), {'fields': ('is_active',)}),  # removed 'user_permissions'
        (_('Important dates'), {'fields': ('last_login', 'date_joined')}),
        (_('Custom permissions'), {'fields': ('teises_aktai',)}),  # your checkbox here
    )
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('username', 'email', 'password1', 'password2', 'bendrija'),
        }),
    )
    filter_horizontal = ('groups',)
    list_display = ('email', 'bendrija')
    search_fields = ('email', 'bendrija')
    ordering = ('email',)
        
    def save_model(self, request, obj, form, change):
        permission = Permission.objects.get(codename='teises_aktai')
        had = obj.pk and obj.user_permissions.filter(pk=permission.pk).exists()

        user = form.save(commit=False)
        user.save()
        form.save_m2m()

        # Apply new permission based on checkbox
        if form.cleaned_data.get('teises_aktai'):
            user.user_permissions.add(permission)
        else:
            user.user_permissions.remove(permission)

        has = user.user_permissions.filter(pk=permission.pk).exists()
        pastas=obj.email
        link=request.build_absolute_uri(f"/skiltis/teises_aktai")
        link2=request.build_absolute_uri(f"/uzduoti_klausima")
        print(pastas)
        print(had)
        print(has)
        if not had and has:
            send_mail(
                subject="Galite peržiūrėti teisės aktus",
                message=f"Jums suteikta galimybė peržiūrėti teisės aktus. Tai padaryti prisijungę galite čia: {link}",
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[pastas],
                fail_silently=True
            )
        elif had and not has:
            send_mail(
                subject="Nebegalite peržiūrėti teisės aktų",
                message=f"Jūsų galimybė peržiūrėti teisės aktus buvo išjungta, vis dar klausimus užduoti galite čia: {link2}",
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[pastas],
                fail_silently=True
            )


# Register your models here.

class santrauka_ (nested_admin.NestedStackedInline):
    model = santrauka
    max_num = 1
    can_delete = True

class nuorodos(nested_admin.NestedStackedInline):
    model = nuoroda
    extra = 0
    fields=["nuoroda","tekstas"]

class spaudos_nuoroda_(admin.StackedInline):
    max_num=1
    model = spaudos_nuoroda
    fields=["nuoroda"]

class failai (nested_admin.NestedStackedInline):
    model = failas
    extra = 0
    fields=["failo_pavadinimas", "failas", "tipas", "tekstas"]

class spaudos_failas_(admin.StackedInline):
    max_num=1
    model = spaudos_failas
    fields=["failo_pavadinimas", "failas",  "tipas"]

class teises_akto_failas_(admin.StackedInline):
    max_num=1
    model = teises_akto_failas
    fields=["failo_pavadinimas", "failas"]

class nuotraukos (nested_admin.NestedStackedInline):
    model = nuotrauka
    extra = 1

class pastraipos(nested_admin.NestedStackedInline):
    model= pastraipa
    form = pastraipa_form
    extra = 1
    inlines = [nuorodos, failai]

@admin.register(renginys)
class renginys_ (nested_admin.NestedModelAdmin):
    fields=["antraste"]
    inlines =[ santrauka_, pastraipos, nuotraukos]

    def save_related(self, request, form, formsets, change):
        super().save_related(request, form, formsets, change)

        naujiena=form.instance
        naujiena.galerija=True if suskaiciuoja_nuotraukas(formsets)>2 else False 
        naujiena.skiltis="renginiai"
        naujiena.save()

        iterpia_failus_nuorodas(formsets)
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.filter(skiltis='renginiai')

@admin.register(pranesimas)
class pranesimas_ (nested_admin.NestedModelAdmin):
    fields=["antraste"]
    inlines =[ santrauka_, pastraipos]

    def save_related(self, request, form, formsets, change):
        super().save_related(request, form, formsets, change)
        skiltis("pranesimai", form)

        iterpia_failus_nuorodas(formsets)
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.filter(skiltis='pranesimai')

@admin.register(klausimas)
class klausimas_ (nested_admin.NestedModelAdmin):
    fields=["antraste"]
    inlines =[ santrauka_, pastraipos]

    def save_related(self, request, form, formsets, change):
        super().save_related(request, form, formsets, change)
        skiltis("klausimai", form)
        iterpia_failus_nuorodas(formsets)
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.filter(skiltis='klausimai')

@admin.register(teises_aktas)
class teises_aktas_(admin.ModelAdmin):
    fields=["antraste"]
    inlines =[teises_akto_failas_]

    def save_related(self, request, form, formsets, change):
        super().save_related(request, form, formsets, change)
        skiltis("teises_aktai", form)
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.filter(skiltis='teises_aktai')

@admin.register(spaudoje)
class spaudoje_ (admin.ModelAdmin):
    fields=["antraste"]

    inlines =[spaudos_failas_, spaudos_nuoroda_]
    def save_related(self, request, form, formsets, change):
        super().save_related(request, form, formsets, change)
        skiltis("spaudoje", form)
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.filter(skiltis='spaudoje')

@admin.register(uzduotas_klausimas)
class uzduotas_klausimas_ (admin.ModelAdmin):
    pass


