from rest_framework import generics
from .models import Screen
from .serializers import ScreenSerializer

class ScreenListView(generics.ListAPIView):
    queryset = Screen.objects.all()
    serializer_class = ScreenSerializer

class ScreenDetailView(generics.RetrieveAPIView):
    queryset = Screen.objects.all()
    serializer_class = ScreenSerializer
