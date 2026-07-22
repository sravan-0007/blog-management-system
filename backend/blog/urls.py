from django.urls import path

from .views.post_views import (
    BlogPostListCreateView,
    BlogPostDetailView,
)

from .views.comment_views import (
    CommentListCreateView,
    CommentDetailView,
)

urlpatterns = [
    # Blog APIs
    path("posts/", BlogPostListCreateView.as_view()),
    path("posts/<int:pk>/", BlogPostDetailView.as_view()),

    # Comment APIs
    path("comments/", CommentListCreateView.as_view()),
    path("comments/<int:pk>/", CommentDetailView.as_view()),
]