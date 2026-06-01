# Raman - Sistema de Gestão

## 🚀 Sobre o Projeto
O **Raman** é uma plataforma robusta desenvolvida para o gerenciamento colaborativo de convênios com prefeituras e gestão de operações financeiras (empréstimos para servidores e contratados). A aplicação é desenhada com uma estrutura hierárquica rigorosa — abrangendo níveis de *Admin*, *Master* e *Franqueado* — permitindo o controle de escopo e definições dinâmicas de comissionamento de ponta a ponta.

## 🛠️ Tecnologias Principai
* **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
* **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
* **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
* **Componentes UI:** Shadcn/UI (Radix Primitives + Lucide Icons)
* **Banco de Dados:** PostgreSQL
* **ORM:** [Prisma](https://www.prisma.io/)
* **Autenticação:** Componente customizado via JWT usando a biblioteca `jose` (Atenção: Não utiliza NextAuth)
* **Gráficos e Indicadores:** Recharts

## 🔑 Perfis de Acesso (Tipos de Usuários)
O sistema implementa regras de Controle de Acesso e visibilidade (RBAC) focadas em três níveis principais:
* **Admin:** Acesso irrestrito a todas as parametrizações da plataforma. Responsável por gerenciar os perfis *Master*, calibrar taxas gerais, aprovar cadastro de prefeituras e validar exclusões e resets de senhas.
* **Master:** Atua como um gerente regional/nó superior. Ele incorpora recursos e gerencia a base dos *Franqueados* logo abaixo da sua hierarquia, acompanhando suas produções, prefeituras cadastradas e validando os empréstimos (loans).
* **Franqueado:** Agente atuante nas operações diárias. Possui as permissões operacionais para solicitar a agregação de novas prefeituras e inserir e manejar as informações dos empréstimos.

## 🌟 Funcionalidades Mais Relevantes do Sistema
1. **Gestão do Ciclo de Vida de Prefeituras:** Fluxo completo constando status de progresso (ex: *Aguardando Análise*, *Aguardando Decreto*, *Processo em Andamento*, *Ativa*, *Recusada*).
2. **Integração Operacional de Empréstimos (Loans):** Controle financeiro individual com status base de PENDENTE, PAGO e REPROVADO, categorizados entre as modalidades "Servidor" ou "Contratado".
3. **Módulo Centralizado de Comissões:** Cálculo de lucros orientados via tabela de configuração `CommissionConfig` para apurar porcentagens por nível de acesso dinamicamente.
4. **Sistema Intragrupos de Mensageria e Arquivos:** Permite que operadores de prefeituras possam fazer upload de arquivos de prestação de contas (PrefeituraFiles) e interagir num chat interno por registro (PrefeituraMessage).
5. **Notificações Escaláveis:** Alertas in-app integrados diretamente no banco de dados para feedbacks instantâneos sobre alterações de status e mensagens recebidas.
6. **Módulo de Dashboards:** Apresenta indicadores da rentabilidade bruta e percentual com interface otimizada e responsiva.

## ⚙️ Como Executar o Projeto Localmente

### 1. Pré-requisitos
* Node.js (Recomendado v20.9.0 ou superior)
* Servidor PostgreSQL local ou via nuvem

### 2. Configurando o Ambiente
Crie ou edite o arquivo `.env` na raiz do seu projeto com as principais chaves (peça os dados aos outros membros de desenvolvimento caso não tenha os valores de produção).
```env
# Exemplo
DATABASE_URL="postgresql://usuario:senha@localhost:5432/raman?schema=public"
NEXT_PUBLIC_URL="http://localhost:2602"
JWT_SECRET="sua_string_de_seguranca"
```

### 3. Instalação e Execução
No terminal interno, execute a sequência:
```bash
# 1. Instalar pacotes e dependências
npm install

# 2. Empurrar os schemas para o PostgreSQL e gerar os Tipos do Prisma Client
npx prisma db push

# 3. (Opcional) Popular o banco de dados com carga inicial de parâmetros/admin
npm run prisma:seed

# 4. Iniciar o projeto localmente na porta configurada (Default: 2602)
npm run dev
```

Acesse a plataforma pelo navegador no endereço `http://localhost:2602`.

## 📁 Padrões de Código e Guia de Contribuição
Para manter a consistência com o que já foi estabelecido nas regras (Project Rules), siga estas diretrizes:

* **Arquitetura de Componentes:** As páginas do Next.js App Router (em `/app`) devem ser enxutas, importando suas funções e layouts principais de `/components/pages/`. Usamos sempre **Componentes Funcionais com Hooks** do React 19.
* **Nomenclatura:** 
  * Pastas e Rotas devem usar `kebab-case` (ex: `app/minha-rota`).
  * Arquivos de Componentes seguem `PascalCase` (ex: `DashboardGeral.tsx`).
  * Hooks e Funções utilitárias no modelo `camelCase` (ex: `useAuth.ts`, `formatDate.ts`).
* **Estilização Nativa:** Use o modelo utilitário do Tailwind CSS. Jamais inclua CSS no estilo inline. Prefira o `cn([ ])` onde o dinamismo de classes for exigido.
* **Gerenciamento de Estado:** Todo fluxo de dados local se dará com o uso direto do `useState` ou repassado aos `Contexts` do projeto (o projeto **NÃO** usa Redux por definição). Formulários em locais simples não devem arrastar bibliotecas como *Zod* e *React Hook Form*, utilizando estado reativo simples.
* **Requisições à API:** Requisições dentro de componentes Client-Side são manipuladas usando `fetch()` no escopo do `useEffect`, espelhadas às API Routes localizadas em `/app/api`. Utilize o bloqueio de Loading de UI preventivamente.
* **Idiomas e Textos:** Chaves, código fonte e banco de dados continuam padronizados em Inglês, porém todas as rotuladas visuais de View/Design, assim como eventuais comentários informativos, devem estar focados para o idioma **Português do Brasil (PT-BR)**.
