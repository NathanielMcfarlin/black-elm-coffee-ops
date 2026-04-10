from django.contrib import admin
from .models import EventInquiry, Location, MenuItem, WholesaleLead

admin.site.register(Location)
admin.site.register(MenuItem)
admin.site.register(EventInquiry)
admin.site.register(WholesaleLead)
