# backend/api/serializers.py
from rest_framework import serializers
from .models import Users, Bookings

class UsersSerializer(serializers.ModelSerializer):
    class Meta:
        model = Users
        fields = '__all__'

class BookingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bookings
        fields = '__all__'
    class Meta:
        model = Bookings
        fields = '__all__'
        read_only_fields = ['updated_at'] 