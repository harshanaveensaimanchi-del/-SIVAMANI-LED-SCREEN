import django
import os
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from screens.models import Plan

# Seed plans matching the user's SQL
plans_data = [
    {'name': '1 Day Plan', 'duration_days': 1, 'description': 'Events & Announcements', 'price': 500, 'is_popular': False},
    {'name': '1 Month Plan', 'duration_days': 30, 'description': 'Branding & Awareness', 'price': 10000, 'is_popular': True},
    {'name': '365 Days Plan', 'duration_days': 365, 'description': 'Long Term Dominance', 'price': 80000, 'is_popular': False},
]

for plan_data in plans_data:
    plan, created = Plan.objects.get_or_create(
        name=plan_data['name'],
        defaults=plan_data
    )
    status = 'CREATED' if created else 'EXISTS'
    print(f"  {status}: {plan.name} - Rs.{plan.price}")

print("\nDone! Plans seeded successfully.")
