from rest_framework.viewsets import ModelViewSet
from ..models import Post
from .serializers import PoastSerializer 
class PostViewSet(ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PoastSerializer  