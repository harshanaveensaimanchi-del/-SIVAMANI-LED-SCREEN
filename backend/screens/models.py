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


class Plan(models.Model):
    name = models.CharField(max_length=50)
    duration_days = models.IntegerField()
    description = models.TextField(blank=True, default='')
    price = models.DecimalField(max_digits=10, decimal_places=2)
    is_popular = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['duration_days']

    def __str__(self):
        return f"{self.name} - ₹{self.price}"
