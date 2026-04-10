from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter
from apps.core.views import EventInquiryViewSet, LocationViewSet, MenuItemViewSet, WholesaleLeadViewSet

router = DefaultRouter()
router.register(r'locations', LocationViewSet)
router.register(r'menu-items', MenuItemViewSet)
router.register(r'event-inquiries', EventInquiryViewSet)
router.register(r'wholesale-leads', WholesaleLeadViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]
