from rest_framework import permissions

class IsDoctor(permissions.BasePermission):
    """
    Custom permission to only allow users with the DOCTOR role to access the view.
    """
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.role == 'DOCTOR'
