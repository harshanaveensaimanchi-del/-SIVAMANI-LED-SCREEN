from django.contrib.auth.models import AbstractUser
from django.db import models

class AdminUser(AbstractUser):
    role = models.CharField(max_length=50, default="admin")

    def __str__(self):
        return self.username
