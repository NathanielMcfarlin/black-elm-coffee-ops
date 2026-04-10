from rest_framework import serializers
from .models import EventInquiry, Location, MenuItem, WholesaleLead


class LocationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Location
        fields = '__all__'


class MenuItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = MenuItem
        fields = '__all__'


class EventInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = EventInquiry
        fields = '__all__'


class WholesaleLeadSerializer(serializers.ModelSerializer):
    class Meta:
        model = WholesaleLead
        fields = '__all__'
