from rest_framework import generics, permissions
from .models import Lead
from .serializers import LeadSerializer


class LeadCreateView(generics.CreateAPIView):
    queryset = Lead.objects.all()
    serializer_class = LeadSerializer
    permission_classes = [permissions.AllowAny]


class LeadListView(generics.ListAPIView):
    queryset = Lead.objects.select_related('plan').all()
    serializer_class = LeadSerializer
    permission_classes = [permissions.IsAdminUser]
