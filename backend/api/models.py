from django.db import models

# Create your models here.
class Users(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=50, default='member')

    def __str__(self):
        return self.name    
    
class Bookings(models.Model):
    user = models.ForeignKey(Users, on_delete=models.CASCADE)
    date = models.DateTimeField()
    description = models.TextField()

    def __str__(self):
        return f"Booking for {self.user.name} on {self.date}"
