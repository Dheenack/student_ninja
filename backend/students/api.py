from ninja import NinjaAPI
from students.models import Student

api = NinjaAPI()

@api.get("/students")
def get_students(request):
    data = Student.objects.values()
    return list(data)