import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { signToken } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function login(req) {
  await dbConnect();
  const { email, password } = await req.json();
  const user = await User.findOne({ email });
  if (!user) return NextResponse.json({ error: 'Usuário não encontrado' }, { status: 401 });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return NextResponse.json({ error: 'Senha incorreta' }, { status: 401 });
  const token = signToken({ id: user._id, role: user.role });
  return NextResponse.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}

export async function register(req) {
  await dbConnect();
  const body = await req.json();
  const { name, email, password, role } = body;
  if (!email || !password || !name) return NextResponse.json({ error: 'Dados incompletos' }, { status: 400 });
  const exists = await User.findOne({ email });
  if (exists) return NextResponse.json({ error: 'Email já registrado' }, { status: 409 });
  const hashed = await bcrypt.hash(password, 10);
  const u = await User.create({ name, email, password: hashed, role: role || 'member' });
  return NextResponse.json({ id: u._id, email: u.email, name: u.name, role: u.role });
}
