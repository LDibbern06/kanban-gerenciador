
import { listTasks, createTask, updateTask, deleteTask } from '@/controllers/tasksController';

export async function GET() {
  return listTasks();
}

export async function POST(req) {
  return createTask(req);
}

export async function PATCH(req) {
  return updateTask(req);
}

export async function DELETE(req) {
  return deleteTask(req);
}
