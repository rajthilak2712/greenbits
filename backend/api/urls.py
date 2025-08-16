from django.urls import path
from .views import RegisterView, PrescriptionCreateView, PrescriptionListView
from rest_framework.authtoken.views import obtain_auth_token

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', obtain_auth_token, name='login'),
    path('prescriptions/create/', PrescriptionCreateView.as_view(), name='prescription-create'),
    path('prescriptions/', PrescriptionListView.as_view(), name='prescription-list'),
]
