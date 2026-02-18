# Gerenciador de Vagas de Emprego.

```bash

# 1. Instalar dependências
npm install

# 2. Executar em desenvolvimento
npm run dev
```

App rodando em: **http://localhost:5173**

---

## 🔐 Autenticação

### Fluxo de Login
1. Usuário faz login com email e senha
2. Backend valida credenciais e retorna JWT
3. Token armazenado no localStorage
4. Requisições incluem token no header `Authorization: Bearer {token}`
5. Rotas protegidas verificam validade do token

### Roles de Acesso
- **ADMIN** - Acesso total ao sistema, pode criar/editar/deletar usuários e dados sensíveis
- **USER** - Acesso a vagas e visualização de dados, restrições em operações sensíveis

---

## 📚 API Endpoints

### Autenticação
```http
POST   /auth/login           # Login
POST   /auth/register        # Registro de novo usuário
```

### Vagas
```http
GET    /vagas            # Listar vagas
GET    /vagas/:id        # Obter vaga por ID
POST   /vagas           # Criar vaga (ADMIN)
PUT    /vagas/:id        # Atualizar vaga (ADMIN)
DELETE /vagas/:id        # Deletar vaga(ADMIN)
```

## 🎨 Recursos Visuais

### Interface Premium
- ✨ Design moderno e responsivo
- 🎯 Sidebar intuitiva com navegação
- 👤 Profile do usuário com dropdown menu
- 🔔 Notificações e feedbacks visuais
- 📱 Totalmente mobile-friendly

### Componentes Principais
- **MainLayout** - Layout base com sidebar e header
- **VagasList** - Gerenciamento das Vagas

---
<img width="1366" height="768" alt="Captura de tela de 2026-02-18 15-44-29" src="https://github.com/user-attachments/assets/a63dec79-74ae-4de8-bf58-30f9eb001098" />

<img width="1366" height="768" alt="Captura de tela de 2026-02-18 15-45-34" src="https://github.com/user-attachments/assets/1e539f8b-a390-48d9-ac0f-12a243076e38" />

<img width="1366" height="768" alt="Captura de tela de 2026-02-18 15-46-48" src="https://github.com/user-attachments/assets/d9dd58aa-280a-4078-afb7-1f56fa7820c1" />



