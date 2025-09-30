import { storage } from "./storage";
import { neon } from "@neondatabase/serverless";

if (process.env.NODE_ENV === 'development') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

const sql = neon(process.env.DATABASE_URL!);

// Script para adicionar dados de exemplo no banco de dados
async function seed() {
  try {
    console.log("🌱 Iniciando seed do banco de dados...");

    // Criar usuário de exemplo com ID fixo usando SQL direto
    await sql`
      INSERT INTO users (id, username, password, email, created_at)
      VALUES ('current-user-id', 'usuario_demo', 'senha123', 'demo@example.com', NOW())
      ON CONFLICT (id) DO NOTHING
    `;
    console.log("✅ Usuário criado");

    // Criar quadro com ID fixo "board-demo" para compatibilidade com o frontend
    await sql`
      INSERT INTO boards (id, title, description, owner_id, created_at, updated_at)
      VALUES ('board-demo', 'Meu quadro do Trello', 'Quadro de demonstração com todas as funcionalidades', 'current-user-id', NOW(), NOW())
      ON CONFLICT (id) DO NOTHING
    `;
    console.log("✅ Quadro criado");

    // Criar etiquetas padrão personalizadas automaticamente
    await storage.createDefaultLabelsForBoard("board-demo");
    console.log("✅ Etiquetas padrão criadas");
    
    // Adicionar membro ao quadro
    await storage.addBoardMember({
      boardId: "board-demo",
      userId: "current-user-id",
      role: "owner",
    });
    console.log("✅ Membro adicionado ao quadro");

    // Criar lista de exemplo com card que tem datas
    const exampleList = await storage.createList({
      boardId: "board-demo",
      title: "Tarefas com Datas",
      position: 0,
    });
    console.log("✅ Lista de exemplo criada");

    // Criar card com datas de exemplo usando SQL direto para incluir datas
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    
    await sql`
      INSERT INTO cards (id, list_id, title, description, position, start_date, due_date, created_at, updated_at)
      VALUES (
        'example-card-with-dates',
        ${exampleList.id},
        'Exemplo com Datas Configuradas',
        'Este cartão tem data de início e prazo configurados!',
        0,
        ${today.toISOString()},
        ${nextWeek.toISOString()},
        NOW(),
        NOW()
      )
      ON CONFLICT (id) DO NOTHING
    `;
    console.log("✅ Cartão de exemplo com datas criado");

    console.log("\n🎉 Seed concluído com sucesso!");
    console.log(`Board ID: board-demo`);
    console.log(`User ID: current-user-id`);
    console.log(`Example List ID: ${exampleList.id}`);
    console.log(`Example Card: Com data de início (hoje) e prazo (daqui a 7 dias)`);
    
    return { boardId: "board-demo", userId: "current-user-id" };
  } catch (error) {
    console.error("❌ Erro ao fazer seed:", error);
    throw error;
  }
}

// Executar se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  seed()
    .then(() => {
      console.log("✅ Processo de seed finalizado");
      process.exit(0);
    })
    .catch((error) => {
      console.error("❌ Falha no seed:", error);
      process.exit(1);
    });
}

export { seed };
