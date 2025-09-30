# 🎯 Trello Clone - Setup Rápido para Replit

## 🚀 Reimportação Rápida

Se você baixou este projeto como ZIP e quer reimportar no Replit:

### 1️⃣ Criar novo Repl
- Importe o ZIP no Replit
- Aguarde o upload completar

### 2️⃣ Provisionar Database
- Vá em **Tools > Database** no Replit
- Clique em **Create Database** 
- Selecione **PostgreSQL**
- O `DATABASE_URL` será configurado automaticamente

### 3️⃣ Setup Completo (UM COMANDO!)
```bash
npm run setup
```

Este comando faz TUDO:
- ✅ Instala 563 pacotes npm
- ✅ Cria todas as tabelas do banco
- ✅ Popula dados de exemplo
- ✅ **Cria as 15 etiquetas personalizadas com cores HEX**

### 4️⃣ Iniciar o App
```bash
npm run dev
```

O servidor vai rodar em `http://localhost:5000`

---

## 🏷️ IMPORTANTE: Etiquetas Personalizadas

As **15 etiquetas com cores HEX** estão salvas NO CÓDIGO (não no banco):
- 📁 Arquivo: `server/storage.ts`
- 🔧 Função: `createDefaultLabelsForBoard()`
- ⚠️ **NUNCA delete** esta função ou o arquivo `server/seed.ts`

Etiquetas incluídas:
- Urgente, Importante, Concluído, Em Progresso, Bloqueado
- Revisão, Bug, Feature, Documentação, Design
- Backend, Frontend, Prioridade Alta, Média e Baixa

Cada etiqueta tem uma cor HEX personalizada que funciona perfeitamente!

---

## 📦 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run setup` | Setup completo (instala + banco + dados) |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build para produção |
| `npm run start` | Servidor de produção |
| `npm run db:push` | Sincroniza schema do banco |
| `npm run db:seed` | Popula dados de exemplo |

---

## 🔧 Tecnologias

- **Frontend:** React 18 + Vite + TypeScript + Tailwind CSS
- **Backend:** Express.js + Node.js
- **Database:** PostgreSQL (Neon) + Drizzle ORM
- **Real-time:** WebSocket (ws library)
- **UI:** Radix UI + Framer Motion

---

## 📚 Documentação Completa

Veja `replit.md` para documentação técnica completa, incluindo:
- Arquitetura do sistema
- Estrutura de dados
- Funcionalidades implementadas
- Histórico de correções

---

## ✅ Verificação de Funcionamento

Após `npm run dev`, você deve ver:
- ✅ Servidor rodando em port 5000
- ✅ WebSocket conectado
- ✅ Board "Meu quadro do Trello" carregado
- ✅ Botão "Adicionar outra lista"
- ✅ 15 etiquetas disponíveis ao clicar em um card

**Se tudo estiver OK, você está pronto para usar! 🎉**
