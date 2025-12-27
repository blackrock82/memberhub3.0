from django.db import models
from users.models import User

class Booking(models.Model):
    topic = models.CharField(max_length=100)
    date = models.DateField()
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="bookings"
    )
    consultant = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="consultations"
    )
    description = models.TextField(default="")

    def __str__(self):
        return f"{self.topic} on {self.date}"
