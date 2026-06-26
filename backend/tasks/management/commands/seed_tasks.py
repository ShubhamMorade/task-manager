from django.core.management.base import BaseCommand

from tasks.models import Task


class Command(BaseCommand):
    help = "Seeds the database with a handful of sample tasks."

    def handle(self, *args, **options):
        if Task.objects.exists():
            self.stdout.write("Tasks already exist, skipping seed.")
            return

        sample_tasks = [
            {
                "title": "Set up project repository",
                "description": "Initialize git repo and push the boilerplate code.",
                "status": Task.DONE,
            },
            {
                "title": "Design database schema",
                "description": "Decide on fields and relationships for the Task model.",
                "status": Task.DONE,
            },
            {
                "title": "Build REST API endpoints",
                "description": "Implement list, create and update endpoints for tasks.",
                "status": Task.IN_PROGRESS,
            },
            {
                "title": "Connect React frontend to API",
                "description": "Wire up the form and task list to the Django backend.",
                "status": Task.IN_PROGRESS,
            },
            {
                "title": "Write README documentation",
                "description": "Add setup instructions for both backend and frontend.",
                "status": Task.PENDING,
            },
            {
                "title": "Add status filter dropdown",
                "description": "",
                "status": Task.PENDING,
            },
        ]

        for task_data in sample_tasks:
            Task.objects.create(**task_data)

        self.stdout.write(self.style.SUCCESS(f"Created {len(sample_tasks)} sample tasks."))
