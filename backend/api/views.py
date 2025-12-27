# backend/api/views.py
from  rest_framework import viewsets
from .models import Users, Bookings
from .serializers import UsersSerializer, BookingsSerializer

class UserViewSet(viewsets.ModelViewSet):
    queryset = Users.objects.all()
    serializer_class = UsersSerializer

class BookingsViewSet(viewsets.ModelViewSet):
    queryset = Bookings.objects.all()
    serializer_class = BookingsSerializer