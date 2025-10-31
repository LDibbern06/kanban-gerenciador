
import { listProjects, createProject } from '@/controllers/projectsController';

export async function GET() {
  return listProjects();
}

export async function POST(req) {
  return createProject(req);
}
