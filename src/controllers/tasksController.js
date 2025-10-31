import dbConnect from '@/lib/dbConnect';
import Task from '@/models/Task';
import { NextResponse } from 'next/server';

export async function listTasks() {
  await dbConnect();
  const tasks = await Task.find().populate('assignedTo project').lean();
  return NextResponse.json(tasks);
}

export async function createTask(req) {
  await dbConnect();
  const body = await req.json();
  const t = await Task.create(body);
  return NextResponse.json(t);
}

export async function updateTask(req) {
  await dbConnect();
  const body = await req.json();
  const { id, updates } = body;
  const t = await Task.findByIdAndUpdate(id, updates, { new: true });
  return NextResponse.json(t);
}

export async function deleteTask(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });
  await Task.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
