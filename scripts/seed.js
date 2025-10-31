
/**
 * Para rodar: node scripts/seed.js
 * Certifique-se de ter instalado dependências e configurado MONGODB_URI em .env.local
 */
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import dbConnect from '../src/lib/dbConnect.js';
import User from '../src/models/User.js';
import Project from '../src/models/Project.js';
import bcrypt from 'bcryptjs';

async function run() {
  await dbConnect();
  const pass = await bcrypt.hash('senha123', 10);
  let u = await User.findOne({ email: 'manager@empresa.test' });
  if (!u) u = await User.create({ name: 'Gerente', email: 'manager@empresa.test', password: pass, role: 'manager' });
  let p = await Project.findOne({ name: 'Projeto Inicial' });
  if (!p) p = await Project.create({ name: 'Projeto Inicial', description: 'Projeto criado pelo seed', owner: u._id, members: [u._id] });
  console.log('Seed finalizado. Usuário:', u.email);
  process.exit(0);
}

run().catch(e=>{ console.error(e); process.exit(1); });
