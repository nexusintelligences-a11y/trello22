# Trello Clone - Comprehensive Kanban Board

## Overview
This project is a comprehensive Trello clone designed for advanced collaboration, automation, and personalization within a Kanban board system. It aims to be a robust platform for project management, team collaboration, and task organization, featuring real-time collaboration, voting, notifications, templates, and attachments. The system prioritizes an intuitive user experience and high performance for efficient project oversight.

## Recent Changes
### ✅ Sistema de Datas Corrigido (30/09/2025)
O sistema de edição de datas de início (`startDate`) e prazo (`dueDate`) foi completamente corrigido e agora funciona 100%:

**Problemas Resolvidos:**
1. **Bug no `updateCard()`**: Corrigido índice de parâmetro SQL incorreto na cláusula WHERE que impedia a atualização de datas
2. **Bug no `getCard()`**: Resolvido problema do Drizzle ORM com campos timestamp do Neon que retornava datas como `null` - agora usa SQL direto

**Funcionalidades Garantidas:**
- ✅ Edição completa de datas via `DateTimePicker` no `CardDetailModal`
- ✅ Persistência correta das datas no banco de dados PostgreSQL
- ✅ Conversão adequada entre ISO strings e Date objects
- ✅ Atualização automática do campo `updatedAt`
- ✅ **PRESERVAÇÃO DAS DATAS**: Todas as datas são salvas no banco de dados e serão mantidas quando o projeto for baixado como ZIP e reimportado

**Arquivos Modificados:**
- `server/storage.ts`: Correções nas funções `getCard()` e `updateCard()`
- Ambas agora usam SQL direto para evitar bugs do Drizzle ORM com timestamp fields no Neon

## User Preferences
- **Linguagem**: Interface em português brasileiro
- **Estilo de Código**: Functional components com hooks
- **Nomenclatura**: camelCase para variáveis, PascalCase para componentes
- **Formatação**: Prettier + ESLint
- **Debug**: Utilizar logs do servidor via console.log, WebSocket logs para debug de conexão, LSP diagnostics para erros TypeScript e browser console para debug frontend.

## System Architecture

### UI/UX Decisions
The project utilizes Radix UI with Tailwind CSS for accessible and modern UI components. It supports extensive personalization, including board background customization with solid colors, gradients, Unsplash images, and geometric patterns, all with real-time preview. Visual indicators for card aging (New, Normal, Warning, Critical) are also integrated.

### Technical Implementations
The frontend is built with **React 18**, **Vite**, and **TypeScript**, styled with **Tailwind CSS** + **Radix UI**. It uses **@dnd-kit** for drag & drop, **React Query** for state management, and **Wouter** for routing. Real-time features are handled via the native **WebSocket API**.

The backend is powered by **Express.js** with **PostgreSQL** (Neon) managed by **Drizzle ORM**. Authentication uses **Passport.js** (Local Strategy), and real-time communication is facilitated by the **ws library** for WebSockets. Sessions are managed with `express-session` and `connect-pg-simple`.

### Feature Specifications
- **Attachment Manager**: Supports multiple file uploads, external links, image previews, and downloads.
- **Template Manager**: Enables reusable card and board templates (featured, team, personal) and custom template creation.
- **Voting System**: Allows positive/negative voting on cards with visual scores and voter lists.
- **Notification Center**: Provides real-time notifications for mentions, assignments, deadlines, comments, and card movements.
- **Permissions Manager**: Offers four permission levels (Owner, Admin, Member, Observer) with email invitations and role management.
- **Real-time Collaboration**: Features persistent WebSocket connections for automatic synchronization, online user indicators, and presence tracking.
- **Custom Labels**: Dynamic custom label colors using HEX codes are stored and rendered dynamically. Date and time functionalities for cards (start and due dates) are fully implemented.

### System Design Choices
- **Database Schema**: A centralized `shared/schema.ts` defines core tables for `users`, `boards`, `lists`, `cards`, `labels`, and related entities.
- **Project Structure**: Clear separation between `client/` (frontend), `server/` (backend), and `shared/` (shared code).
- **Authentication & Security**: Passport.js for authentication, persistent PostgreSQL sessions, bcrypt for password hashing, protected backend routes, and Zod for validation.
- **WebSocket Events**: Defined events for `join`, `leave`, `update`, `presence`, `sync`, and `notification`.
- **Etiquetas Padrão Persistentes**: 15 default labels with custom HEX colors are automatically created for each new board via `createDefaultLabelsForBoard()` in `server/storage.ts`, ensuring their preservation across reimports.

## External Dependencies
- **Frontend**:
    - `react`, `react-dom`
    - `@tanstack/react-query`
    - `@dnd-kit/*`
    - `@radix-ui/*`
    - `date-fns`
    - `lucide-react`
    - `tailwindcss`
    - `react-day-picker`
- **Backend**:
    - `express`
    - `drizzle-orm`
    - `@neondatabase/serverless` (for PostgreSQL)
    - `passport`, `passport-local`
    - `ws` (WebSocket library)
    - `bcrypt`
    - `express-session`
    - `connect-pg-simple`
- **Deployment & Hosting**:
    - Replit (Node.js, PostgreSQL with `DATABASE_URL`, port 5000)