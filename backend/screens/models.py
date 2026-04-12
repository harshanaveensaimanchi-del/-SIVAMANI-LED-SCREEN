from django.db import models

class Screen(models.Model):
    STATUS_CHOICES = [
        ('Available', 'Available'),
        ('Booked', 'Booked'),
    ]

    location = models.CharField(max_length=100)
    size = models.CharField(max_length=50)
    traffic_count = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Available')
    image = models.ImageField(upload_to='screens/', blank=True, null=True)

    def __str__(self):
        return f"{self.location} ({self.status})"
