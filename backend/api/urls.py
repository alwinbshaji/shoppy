from django.urls import path
from .views import status_check

urlpatterns =[
    path('check/',status_check, name='check_status',)
]
