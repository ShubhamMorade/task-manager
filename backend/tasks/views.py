from rest_framework import status as http_status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Task
from .serializers import TaskSerializer

VALID_STATUSES = [choice[0] for choice in Task.STATUS_CHOICES]


class TaskListCreateView(APIView):
    """Handles GET /api/tasks/ and POST /api/tasks/"""

    def get(self, request):
        status_param = request.query_params.get("status")

        if status_param is not None:
            if status_param not in VALID_STATUSES:
                return Response(
                    {
                        "error": (
                            f"Invalid status '{status_param}'. "
                            f"Must be one of {VALID_STATUSES}."
                        )
                    },
                    status=http_status.HTTP_400_BAD_REQUEST,
                )
            tasks = Task.objects.filter(status=status_param)
        else:
            tasks = Task.objects.all()

        serializer = TaskSerializer(tasks, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = TaskSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=http_status.HTTP_201_CREATED)
        return Response(serializer.errors, status=http_status.HTTP_400_BAD_REQUEST)


class TaskDetailView(APIView):
    """Handles GET, PATCH and DELETE for /api/tasks/<id>/"""

    def get_object(self, pk):
        try:
            return Task.objects.get(pk=pk)
        except Task.DoesNotExist:
            return None

    def get(self, request, pk):
        task = self.get_object(pk)
        if task is None:
            return Response({"error": "Task not found."}, status=http_status.HTTP_404_NOT_FOUND)
        return Response(TaskSerializer(task).data)

    def patch(self, request, pk):
        task = self.get_object(pk)
        if task is None:
            return Response({"error": "Task not found."}, status=http_status.HTTP_404_NOT_FOUND)

        serializer = TaskSerializer(task, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=http_status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        task = self.get_object(pk)
        if task is None:
            return Response({"error": "Task not found."}, status=http_status.HTTP_404_NOT_FOUND)
        task.delete()
        return Response(status=http_status.HTTP_204_NO_CONTENT)
