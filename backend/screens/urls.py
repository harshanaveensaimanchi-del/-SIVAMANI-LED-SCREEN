from django.urls import path
from .views import ScreenListView, ScreenDetailView

urlpatterns = [
    path('', ScreenListView.as_view(), name='screen-list'),
    path('<int:pk>/', ScreenDetailView.as_view(), name='screen-detail'),
]
