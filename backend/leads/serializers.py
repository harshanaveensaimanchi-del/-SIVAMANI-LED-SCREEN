from rest_framework import serializers
from .models import Lead


class LeadSerializer(serializers.ModelSerializer):
    plan_name = serializers.CharField(source='plan.name', read_only=True, default=None)

    class Meta:
        model = Lead
        fields = ['id', 'name', 'phone', 'address', 'pincode', 'plan', 'plan_name', 'status', 'created_at']
        read_only_fields = ['status', 'created_at']
