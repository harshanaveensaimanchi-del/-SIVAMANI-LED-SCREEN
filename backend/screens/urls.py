from django.urls import path
from .views import ScreenListView, ScreenDetailView, PlanListView

urlpatterns = [
    path('', ScreenListView.as_view(), name='screen-list'),
    path('plans/', PlanListView.as_view(), name='plan-list'),
    path('<int:pk>/', ScreenDetailView.as_view(), name='screen-detail'),
]
