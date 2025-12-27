from rest_framework.viewsets import ModelViewSet
from .models import User
from .serializers import UserSerializer

class UserViewSet(ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer

from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import CustomTokenSerializer

class LoginView(TokenObtainPairView):
    serializer_class = CustomTokenSerializer


