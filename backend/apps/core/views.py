from rest_framework import viewsets
from .models import EventInquiry, Location, MenuItem, WholesaleLead
from .serializers import EventInquirySerializer, LocationSerializer, MenuItemSerializer, WholesaleLeadSerializer


class LocationViewSet(viewsets.ModelViewSet):
    queryset = Location.objects.all().order_by('-created_at')
    serializer_class = LocationSerializer


class MenuItemViewSet(viewsets.ModelViewSet):
    queryset = MenuItem.objects.all().order_by('-created_at')
    serializer_class = MenuItemSerializer


class EventInquiryViewSet(viewsets.ModelViewSet):
    queryset = EventInquiry.objects.all().order_by('-created_at')
    serializer_class = EventInquirySerializer


class WholesaleLeadViewSet(viewsets.ModelViewSet):
    queryset = WholesaleLead.objects.all().order_by('-created_at')
    serializer_class = WholesaleLeadSerializer
