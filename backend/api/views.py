from rest_framework import generics, permissions
from .serializers import UserSerializer, PrescriptionSerializer
from .models import User, Prescription
from .permissions import IsDoctor

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer

class PrescriptionCreateView(generics.CreateAPIView):
    queryset = Prescription.objects.all()
    serializer_class = PrescriptionSerializer
    permission_classes = [permissions.IsAuthenticated, IsDoctor]

    def perform_create(self, serializer):
        serializer.save(doctor=self.request.user)


class PrescriptionListView(generics.ListAPIView):
    serializer_class = PrescriptionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        """
        This view should return a list of all the prescriptions
        for the currently authenticated user.
        """
        user = self.request.user
        return Prescription.objects.filter(patient=user)
