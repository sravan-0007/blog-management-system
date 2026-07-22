from rest_framework import generics
from rest_framework.permissions import IsAuthenticatedOrReadOnly

from blog.permissions import IsAuthorOrReadOnly, IsNotAdminOrReadOnly

from blog.models import BlogPost
from blog.serializers import BlogPostSerializer

class BlogPostListCreateView(generics.ListCreateAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    permission_classes = [IsAuthenticatedOrReadOnly, IsNotAdminOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

class BlogPostDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    permission_classes = [IsAuthenticatedOrReadOnly, IsAuthorOrReadOnly, IsNotAdminOrReadOnly]