from django.core.validators import MinValueValidator, RegexValidator
from django.db import models

phone_validator = RegexValidator(regex=r'^\\+?[0-9()\\-\\s]{10,20}$', message='Enter a valid phone number.')


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class Location(TimeStampedModel):
    name = models.CharField(max_length=120)
    address = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=50, default='TN')
    zip_code = models.CharField(max_length=20)
    phone = models.CharField(max_length=20, validators=[phone_validator])
    email = models.EmailField()
    hours = models.CharField(max_length=255)
    notes = models.TextField(blank=True)

    def __str__(self):
        return self.name


class MenuItem(TimeStampedModel):
    name = models.CharField(max_length=120)
    category = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    available = models.BooleanField(default=True)
    contact_email = models.EmailField()
    contact_phone = models.CharField(max_length=20, validators=[phone_validator])

    def __str__(self):
        return self.name


class EventInquiry(TimeStampedModel):
    STATUS_CHOICES = [('new', 'New'), ('contacted', 'Contacted'), ('quoted', 'Quoted'), ('booked', 'Booked'), ('closed', 'Closed')]

    contact_name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=20, validators=[phone_validator])
    event_date = models.DateField()
    event_type = models.CharField(max_length=120)
    guest_count = models.PositiveIntegerField(default=0)
    location_details = models.CharField(max_length=255)
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')

    def __str__(self):
        return f'{self.contact_name} - {self.event_type}'


class WholesaleLead(TimeStampedModel):
    STATUS_CHOICES = [('new', 'New'), ('contacted', 'Contacted'), ('sample_sent', 'Sample Sent'), ('active', 'Active'), ('closed', 'Closed')]

    business_name = models.CharField(max_length=150)
    contact_name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=20, validators=[phone_validator])
    interest_type = models.CharField(max_length=120)
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')

    def __str__(self):
        return f'{self.business_name} - {self.contact_name}'
