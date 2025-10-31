
# Gerenciador Kanban - Projeto Full-Stack (Next.js + MongoDB)

Este é um projeto **Gerenciador de Tarefas Kanban** com Next.js e MongoDB. Inclui autenticação JWT, quadro Kanban interativo , e gerenciamento de tarefas e projetos.

## Tecnologias

- Next.js (App Router)
- Mongoose (MongoDB)
- Autenticação JWT + bcryptjs
- Roles (manager / member)
- SCSS básico
- @dnd-kit para drag-and-drop

## gerenciador-kanban/
-├── src/
-│   ├── app/
-│   │   ├── api/
-│   │   │   ├── auth/
-│   │   │   │   ├── login/route.js
-│   │   │   │   └── register/route.js
-│   │   │   ├── projects/route.js
-│   │   │   └── tasks/route.js
-│   │   ├── globals.scss
-│   │   ├── layout.js
-│   │   ├── page.js (Página inicial)
-│   │   └── login/
-│   │       ├── page.js (Página de login/registro)
-│   │       └── kanban/page.js (Página do Kanban)
-│   ├── controllers/
-│   │   ├── authController.js
-│   │   ├── projectsController.js
-│   │   └── tasksController.js
-│   ├── hooks/
-│   │   └── useKanban.js
-│   ├── lib/
-│   │   ├── auth.js
-│   │   └── dbConnect.js
-│   └── models/
-│       ├── Project.js
-│       ├── Task.js
-│       └── User.js
-├── scripts/
-│   └── seed.js
-├── package.json
-├── README.md

## Como usar

1. Copie `.env.example` para `.env.local` e preencha com sua string do MongoDB e um JWT_SECRET.
2. Instale dependências: `npm install`
3. Rode o seed para criar usuário/projeto inicial: `npm run seed`
4. Execute em desenvolvimento: `npm run dev`
5. Abra `http://localhost:3000`

## Scripts

- `npm run dev`: Servidor de desenvolvimento
- `npm run build`: Build para produção
- `npm run start`: Servidor de produção
- `npm run lint`: Linter
- `npm run seed`: Seed do banco

