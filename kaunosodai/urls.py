from django.urls import path
from . import views

urlpatterns=[
    path("", views.index, name="index"),
    path ("skiltis/<str:skiltis>", views.skiltis, name="skiltis"),
    path ("naujiena/<int:id>", views.naujiena_, name="naujiena"),
    path ("foto_galerija", views.foto_galerija, name="foto_galerija"),
    path ("dokumentai", views.dokumentai, name="dokumentai"),
    path ("apie_mus", views.apie_mus, name="apie_mus"),
    path ("galerija/<int:id>", views.galerija, name="galerija"),\
    path ("registracija", views.registracija, name="registracija"),
    path ("patvirtinimas/<str:uidb64>/<path:token>", views.pasto_patvirtinimas, name="pasto_patvirtinimas"),
    path ("prisijungimas<path:path>", views.prisijungimas, name="prisijungimas"),
    path ("atsijungimas", views.atsijungimas, name="atsijungimas"),
    path ("uzduoti_klausima", views.klausimo_uzdavimas, name="klausimo_uzdavimas"),
    path ("naujas_slaptazodis", views.pamirstas_slaptazodis, name="pamirstas_slaptazodis"),
    path ("naujas_slaptazodis/<str:uidb64>/<path:token>", views.slaptazodzio_keitimas, name="slaptazodzio_keitimas"),
    path ("media/failai/<str:filename>", views.failai, name="failai"),
]