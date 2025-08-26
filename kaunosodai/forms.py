from django import forms
from .models import pastraipa
import re

class nuima_nuorodas(forms.Textarea):
    def format_value(self, value):
        if value:
            value = re.sub(r"<a[^>]*>(.*?)</a>", r'\1', value)
        return super().format_value(value)

class pastraipa_form(forms.ModelForm):
    class Meta:
        fields = ["pastraipa"]
        model = pastraipa
        widgets = {
            'pastraipa': nuima_nuorodas()
        }
