import dbConnect from '@/lib/dbConnect';
import Project from '@/models/Project';
import { NextResponse } from 'next/server';

export async function listProjects() {
  await dbConnect();
  const projects = await Project.find().populate('owner members').lean();
  return NextResponse.json(projects);
}

export async function createProject(req) {
  await dbConnect();
  const body = await req.json();
  const p = await Project.create(body);
  return NextResponse.json(p);
}
