import json

from django.conf import settings
from django.http import FileResponse, Http404
from django.shortcuts import render
from django.views.decorators.http import require_safe

projects = json.loads((settings.BASE_DIR / "projects.json").read_text(encoding="utf-8"))


@require_safe
def home(request):
    return render(request, "index.html", {"projects": projects})


@require_safe
def asset(request, name):
    try:
        return FileResponse((settings.BASE_DIR / name).open("rb"))
    except FileNotFoundError:
        raise Http404
