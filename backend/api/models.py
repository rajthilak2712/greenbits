from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = (
        ("PATIENT", "Patient"),
        ("DOCTOR", "Doctor"),
        ("MEDICAL_STORE", "Medical Store"),
        ("LAB", "Lab"),
        ("PHARMA_COMPANY", "Pharma Company"),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)

class PatientProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, primary_key=True)
    # Add patient specific fields here, e.g., medical history
    medical_history = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.user.username


class Prescription(models.Model):
    doctor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='prescriptions_written')
    patient = models.ForeignKey(User, on_delete=models.CASCADE, related_name='prescriptions_received')
    medication = models.CharField(max_length=100)
    dosage = models.CharField(max_length=100)
    instructions = models.TextField()
    date_prescribed = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Prescription for {self.patient.username} by Dr. {self.doctor.username}"

class DoctorProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, primary_key=True)
    # Add doctor specific fields here, e.g., specialization
    specialization = models.CharField(max_length=100)

    def __str__(self):
        return self.user.username
