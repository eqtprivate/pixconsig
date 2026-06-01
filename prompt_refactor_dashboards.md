
# Contexto e Objetivo
Você é um Arquiteto de Software Sênior (Claude Opus 4.6). Sua tarefa é criar um **Plano de Implementação Detalhado** para refatorar os dashboards da aplicação (Admin, Master, Franqueado).
O executor deste plano será o Agente **Gemini Pro High**, que é excelente em gerar código, mas precisa de instruções precisas, estruturadas e sem ambiguidades.

**Meta:** Substituir os dados mockados (`services/dashboardData.ts`) por dados reais do banco de dados (Prisma/PostgreSQL), mantendo o design **exatamente igual**.

---

# Análise da Estrutura Atual
1.  **Componentes de UI:**
    *   `components/dashboards/AdminDashboard.tsx`
    *   `components/dashboards/MasterDashboard.tsx`
    *   `components/dashboards/FranqueadoDashboard.tsx`
    *   *Nota:* Usam componentes visuais como `StatCard`, `RankingCard`, `LoanChart`, `ConsolidatedPrefeiturasCard`.

2.  **Backend Existente (Lógica a Reutilizar):**
    *   `app/api/reports/consignados/route.ts`: Já calcula totais, evolução e variação (fidelidade de cálculo).
    *   `app/api/reports/masters/route.ts`: Já calcula performance de masters (rankings).

---

# Instruções para o Plano (Output Esperado)

O plano deve ser dividido em **Fases Sequenciais**. Para cada fase, forneça:
1.  **Arquivos Alvo:** Caminhos absolutos.
2.  **Especificação Técnica:** Interfaces TypeScript, assinaturas de função e lógica detalhada.
3.  **Passos de Execução:** Instruções atômicas para o Gemini (ex: "Crie o arquivo X com o seguinte conteúdo...").

## Requisitos Específicos para o Executor (Gemini)

1.  **Centralização de Lógica (Service Pattern):**
    *   O plano deve instruir a criação de um serviço (`lib/services/dashboard.service.ts` ou similar) que extraia a lógica de cálculo das rotas de API existentes (`reports/consignados`, `reports/masters`).
    *   **Motivo:** As rotas de API e os Dashboards devem consumir a **mesma** lógica de negócio para evitar divergência de dados.
    *   *Instrução ao Claude:* Defina as funções deste serviço, ex: `getDashboardStats(userId, userType)`, `getRankingMetrics()`.

2.  **Definição de Tipos (TypeScript):**
    *   O plano **DEVE** conter as interfaces TypeScript exatas para os dados que o Frontend espera.
    *   Exemplo: Interface `DashboardMetrics` que casa com as props dos componentes `StatCard`, `LoanChart`, etc.

3.  **Novos Endpoints de API (BFF - Backend for Frontend):**
    *   Instrua a criação de um endpoint unificado para cada dashboard (ex: `/api/dashboard/summary`) para evitar múltiplas requisições ("waterfall").
    *   Defina o formato JSON da resposta.

4.  **Refatoração do Frontend:**
    *   Instrua a criação de um hook customizado (ex: `useDashboardMetrics.ts`) para buscar os dados.
    *   O hook deve gerenciar estados de `loading` e `error`.
    *   Instrua a substituição dos dados mockados nos componentes (`AdminDashboard`, etc.) pelo retorno desse hook.

## Regras de Negócio Importantes
*Certifique-se de que o plano cubra:*
*   **Admin:** Vê dados globais (Soma de tudo).
*   **Master:** Vê dados apenas da sua rede (Prefeituras dele + Prefeituras dos seus Franqueados).
*   **Franqueado:** Vê dados apenas das suas Prefeituras diretas.
*   **Contadores de Status:** "Ativo", "Pendente", "Inativo" (Isso é usado no `ConsolidatedPrefeiturasCard`).

---

# Formato do Output
Gere um arquivo Markdown com o plano. Use blocos de código para exemplificar as interfaces e a estrutura dos novos serviços. Seja didático, pois o Gemini executará passo a passo.
