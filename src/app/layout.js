import './globals.scss';
import Link from 'next/link';

export const metadata = {
  title: 'Gerenciador Kanban'
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="container">
          <header className="app-header">
            <div>
              <strong>Gerenciador Kanban</strong>
            </div>
            <nav>
              <Link href="/">Home</Link>
              <Link href="/login" style={{ marginLeft: 12 }}>Login</Link>
            </nav>
          </header>
          <main>
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
