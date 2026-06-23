from django.contrib import admin
from django.urls import path
from students.api import api
from students.views import student_page

urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/', api.urls),

    path('students/', student_page)
]