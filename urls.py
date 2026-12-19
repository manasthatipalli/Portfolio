from django.urls import path, re_path

from views import asset, home

urlpatterns = [
    path("", home, name="home"),
    path("index.html", home),
    re_path(r"^(?P<name>app\.js|profile_photo\.webp|certificates/[a-zA-Z0-9_-]+\.(?:jpg|pdf))$", asset),
]
