'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

const Kanban = dynamic(() => import('./kanban/page'), { ssr: false });

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [register, setRegister] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(()=>{
    // se já houver token, manter usuário logado e mostrar Kanban
    try {
      const token = localStorage.getItem('token');
      if (token) setLoggedIn(true);
    } catch (e) {
      // localStorage pode não estar disponível em alguns ambientes; silencioso
    }
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const url = register ? '/api/auth/register' : '/api/auth/login';
    const body = register ? { name, email, password } : { email, password };
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json();
    setLoading(false);
    if (data.error) return alert(data.error);
    if (data.token) {
      localStorage.setItem('token', data.token);
      setLoggedIn(true);
    }
    alert('Sucesso!');
    // não redirecionar: mostramos o Kanban inline via state (router.push pode continuar como fallback se desejar)
  }

  if (loggedIn) {
    return (
      <div>
        <h2>Bem-vindo — Kanban</h2>
        <Kanban />
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        maxWidth: '400px',
        width: '90%'
      }}>
        <h2 style={{
          textAlign: 'center',
          color: '#333',
          marginBottom: '24px',
          fontSize: '2rem',
          fontWeight: '700'
        }}>
          {register ? 'Criar Conta' : 'Entrar'}
        </h2>
        <form onSubmit={handleSubmit}>
          {register && (
            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#555',
                fontWeight: '500'
              }}>
                Nome
              </label>
              <input
                value={name}
                onChange={e=>setName(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '16px',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          )}
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#555',
              fontWeight: '500'
            }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e=>setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#555',
              fontWeight: '500'
            }}>
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={e=>setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              transition: 'background 0.3s ease'
            }}
          >
            {loading ? 'Carregando...' : (register ? 'Criar Conta' : 'Entrar')}
          </button>
        </form>
        <hr style={{
          margin: '24px 0',
          border: 'none',
          borderTop: '1px solid #eee'
        }}/>
        <button
          onClick={()=>setRegister(!register)}
          style={{
            width: '100%',
            padding: '12px',
            background: 'transparent',
            color: '#667eea',
            border: '2px solid #667eea',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          {register ? 'Já tenho conta' : 'Quero criar conta'}
        </button>
      </div>
    </div>
  )
}

