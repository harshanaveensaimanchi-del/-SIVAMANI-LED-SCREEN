from django.urls import path
from .views import LeadCreateView, LeadListView

urlpatterns = [
    path('', LeadCreateView.as_view(), name='lead-create'),
    path('list/', LeadListView.as_view(), name='lead-list'),
]
