from rest_framework import generics
from .models import Screen, Plan
from .serializers import ScreenSerializer, PlanSerializer


class ScreenListView(generics.ListAPIView):
    queryset = Screen.objects.all()
    serializer_class = ScreenSerializer


class ScreenDetailView(generics.RetrieveAPIView):
    queryset = Screen.objects.all()
    serializer_class = ScreenSerializer


class PlanListView(generics.ListAPIView):
    queryset = Plan.objects.all()
    serializer_class = PlanSerializer
