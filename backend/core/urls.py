from django.contrib import admin
from django.urls import path, include
from users.views import LoginView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path("admin/", admin.site.urls),
    path('api/', include('api.urls')), 
    path("api/auth/login/", LoginView.as_view()),

    path("api/users/", include("users.urls")),
    path("api/bookings/", include("bookings.urls")),


    path("api/auth/login/", TokenObtainPairView.as_view(), name="login"),
    path("api/auth/refresh/", TokenRefreshView.as_view(), name="refresh"),

]

