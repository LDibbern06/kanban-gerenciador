import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Gerenciador Kanban</h1>
      <p>Bem-vindo ao sistema de gerenciamento de tarefas Kanban.</p>
      <div>
        <Link href="/login" style={{ margin: '10px', padding: '10px', background: '#007bff', color: 'white', textDecoration: 'none' }}>
          Entrar / Registrar
        </Link>
        <Link href="/login/kanban" style={{ margin: '10px', padding: '10px', border: '1px solid #007bff', color: '#007bff', textDecoration: 'none' }}>
          Ver Kanban
        </Link>
      </div>
    </div>
  )
}

