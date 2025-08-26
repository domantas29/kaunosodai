from django.db import models
from django.contrib.auth.models import AbstractUser
from .pagalbines import *
# Create your models here.
class User(AbstractUser):
    bendrija=models.CharField(max_length=50, default="")

    class Meta:
        permissions = [
            ("teises_aktai", "Gali matyti teises aktus"),
        ]

class naujiena (models.Model):
    antraste=models.TextField()
    data=models.DateField(auto_now_add=True)
    perziuros=models.IntegerField(default=0)
    skiltis=models.CharField(max_length=20)
    galerija=models.BooleanField(default=False)

    def convert(self, method):
        dict = {
            "id":self.id,
            "antraste":self.antraste,
            "data":self.data.strftime("%Y-%m-%d"),
            "perziuros":self.perziuros,
            "skiltis":self.skiltis
        }
        if method != "pop_naujausios" and  method != "foto":
            dict=prideda_skilties_ir_naujienos_dalykus(self, dict)

        if method=="naujiena":
            dict=prideda_naujienos_dalykus(self, dict)

        return dict
    
    def __str__(self):
        return self.antraste

class renginys (naujiena):
    class Meta:
        proxy = True
        verbose_name = "Renginys"
        verbose_name_plural = "Renginiai"

class pranesimas (naujiena):
    class Meta:
        proxy = True
        verbose_name = "Pranesimas"
        verbose_name_plural = "Pranesimai"

class teises_aktas (naujiena):
    class Meta:
        proxy = True
        verbose_name = "Teises aktas"
        verbose_name_plural = "Teises aktai"

class spaudoje (naujiena):
    class Meta:
        proxy = True
        verbose_name = "Spaudoje"
        verbose_name_plural = "Spaudoje"

class klausimas (naujiena):
    class Meta:
        proxy = True
        verbose_name = "Klausimas"
        verbose_name_plural = "Klausimai"

class spaudoje (naujiena):
    class Meta:
        proxy = True
        verbose_name = "Spaudoje"
        verbose_name_plural = "Spaudoje"

class santrauka(models.Model):
    santrauka=models.TextField()
    naujiena=models.OneToOneField(naujiena, on_delete=models.CASCADE, related_name="santrauka")

class pastraipa(models.Model):
    pastraipa=models.TextField()
    naujiena=models.ForeignKey(naujiena, on_delete=models.CASCADE, related_name="pastraipos")

class nuoroda(models.Model):
    nuoroda=models.URLField(max_length=250)
    tekstas=models.TextField(null=True)
    naujiena=models.ForeignKey(naujiena, on_delete=models.CASCADE, related_name="nuorodos", null=True)
    pastraipa=models.ForeignKey(pastraipa, on_delete=models.CASCADE, related_name="nuorodos", null=True)

class spaudos_nuoroda(nuoroda):
    class Meta:
        proxy = True

TIPAI=(("kreipimasis","kreipimasis"), ("teises aktas", "teises_aktas"), ("kita","kita"))
class failas(models.Model):
    failas=models.FileField(upload_to ="failai")
    failo_pavadinimas=models.CharField(max_length=100)
    tekstas=models.TextField(null=True)
    tipas=models.CharField(choices=TIPAI, default="teises_aktas")
    naujiena=models.ForeignKey(naujiena, on_delete=models.CASCADE, related_name="failai", null=True)
    pastraipa=models.ForeignKey(pastraipa, on_delete=models.CASCADE, related_name="failai", null=True)

    def convert(self):
        return {
            "pavadinimas":self.failo_pavadinimas,
            "url":self.failas.url
        }

class spaudos_failas(failas):
    class Meta:
        proxy = True

class teises_akto_failas(failas):
    class Meta:
        proxy = True

class nuotrauka(models.Model):
    failas=models.FileField(upload_to ="img")
    pagrindine=models.BooleanField()
    pastraipa=models.ForeignKey(naujiena, on_delete=models.CASCADE, related_name="nuotraukos")

class uzduotas_klausimas(models.Model):
    tekstas=models.TextField()
    vartotojas=models.ForeignKey('User', on_delete=models.CASCADE, related_name="klausimai")
    class Meta:
        verbose_name = "Užduotas Klausimas"
        verbose_name_plural = "Užduoti Klausimai"
    
    def __str__(self):
        return self.tekstas








    


