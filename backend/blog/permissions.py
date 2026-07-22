from rest_framework.permissions import BasePermission


class IsAuthorOrReadOnly(BasePermission):
    """
    Allow anyone to read.
    Only the author can update or delete.
    """

    def has_object_permission(self, request, view, obj):
        # Safe methods (GET, HEAD, OPTIONS)
        if request.method in ("GET", "HEAD", "OPTIONS"):
            return True

        return obj.author == request.user


class IsNotAdminOrReadOnly(BasePermission):
    """
    Allow anyone to read.
    Do not allow administrators (is_staff or is_superuser) to perform write operations (POST, PUT, PATCH, DELETE).
    """

    def has_permission(self, request, view):
        if request.method in ("GET", "HEAD", "OPTIONS"):
            return True

        if request.user and request.user.is_authenticated:
            if request.user.is_staff or request.user.is_superuser:
                return False

        return True