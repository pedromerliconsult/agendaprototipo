# AgendaHealth - Sistema de Gestão para Clínicas

## 📋 Descrição

AgendaHealth é uma solução SaaS multi-tenant completa para gestão de clínicas de massoterapia, fisioterapia e quiropraxia. O sistema foi desenvolvido para reduzir no-shows, gerenciar agendamentos, confirmações, pacotes recorrentes e financeiro básico.

## 🎯 Características Principais

### Multi-Tenant & Isolamento de Dados
- Isolamento completo por `clinic_id`
- Cada clínica possui seu próprio conjunto de dados
- Links públicos de agendamento personalizados
- Possibilidade de domínios personalizados futuros

### Níveis de Acesso
- **Super Admin**: Acesso total à plataforma
- **Clinic Admin**: Acesso administrativo da clínica
- **Patient**: Acesso ao portal do paciente

### Módulos do Sistema
- ✅ Autenticação e permissões
- ✅ Agenda inteligente com confirmações
- ✅ Gestão de pacientes (CRM básico)
- ✅ Gestão de serviços
- ✅ Gestão de pacotes
- ✅ Financeiro básico
- ✅ Relatórios e dashboard
- ✅ Templates de mensagens WhatsApp
- ✅ Sistema de suporte
- ✅ Configurações da clínica

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Framework CSS**: Tailwind CSS
- **Ícones**: Font Awesome
- **Gráficos**: Chart.js
- **API**: RESTful Table API integrada
- **Responsive**: Mobile-first design

## 📁 Estrutura de Arquivos

```
AgendaHealth/
├── index.html                    # Página de login
├── forgot-password.html         # Recuperação de senha
├── js/
│   └── auth.js                  # Autenticação
├── super-admin/
│   └── dashboard.html           # Dashboard do Super Admin
├── clinic-admin/
│   ├── dashboard.html           # Dashboard da Clínica
│   ├── appointments.html        # Módulo de agenda
│   ├── patients.html           # Módulo de pacientes
│   ├── services.html           # Módulo de serviços
│   ├── packages.html           # Módulo de pacotes
│   ├── finance.html            # Módulo financeiro
│   ├── reports.html          # Dashboard de relatórios
│   ├── messages.html           # Sistema de mensagens
│   ├── support.html           # Sistema de suporte
│   └── settings.html          # Configurações da clínica
└── patient-portal/
    └── index.html              # Portal do paciente
```

## 🚀 Instalação e Configuração

### Requisitos Mínimos
- Servidor web com suporte a HTML, CSS e JavaScript
- Acesso à internet (para CDN)
- Navegador moderno (Chrome, Firefox, Safari, Edge)

### Instalação no Hostinger

1. **Upload dos arquivos**:
   - Acesse o painel do Hostinger
   - Vá para "Gerenciador de Arquivos"
   - Faça upload de todos os arquivos mantendo a estrutura

2. **Configuração de permissões**:
   - Certifique-se de que os arquivos HTML tenham permissão de leitura
   - Não são necessárias permissões especiais para este sistema estático

3. **Acesso inicial**:
   - Acesse: `https://seudominio.com/index.html`
   - Use as credenciais padrão (serão fornecidas)

## 🔑 Acesso e Autenticação

### Credenciais Padrão
- **Super Admin**: Acesso através do painel de administração
- **Clinic Admin**: Criado pelo Super Admin
- **Patient**: Auto-cadastro através do portal público

### Sessão e Armazenamento
- Utiliza localStorage para gerenciamento de sessão
- Tokens e IDs armazenados localmente
- Logout limpa todos os dados locais

## 📊 Dashboards e Relatórios

### Dashboard da Clínica
- Total de consultas do dia
- Próximas sessões
- Confirmações pendentes
- Taxa de no-shows
- Receita mensal
- Pacientes sem retorno
- Pacotes expirando

### Dashboard do Super Admin
- Visão geral de todas as clínicas
- Estatísticas agregadas
- Gestão de planos e assinaturas
- Controle de funcionalidades por clínica

## 📱 Funcionalidades por Módulo

### 1. Módulo de Agenda
- Visualizações: diária, semanal e mensal
- Criar, confirmar, remarcar, cancelar consultas
- Marcar no-shows e completar sessões
- Bloqueio de slots
- Integração com WhatsApp

### 2. Módulo de Pacientes
- Cadastro completo com dados pessoais
- Histórico de consultas
- Pacotes ativos
- Anotações do CRM
- Comunicação via WhatsApp

### 3. Módulo de Serviços
- CRUD completo de serviços
- Categorias (massagem, fisioterapia, quiropraxia)
- Duração e preços
- Cálculo de margem de lucro
- Status ativo/inativo

### 4. Módulo de Pacotes
- Criação de pacotes com quantidade de sessões
- Descontos e validade
- Atribuição a pacientes
- Controle de sessões usadas/restantes
- Expiração automática

### 5. Módulo Financeiro
- Controle de receitas e despesas
- Categorias financeiras
- Gráficos de evolução mensal
- Relatórios por período
- Exportação de dados

### 6. Sistema de Mensagens
- Templates personalizáveis
- Variáveis dinâmicas (nome, data, horário)
- Envio manual via WhatsApp
- Histórico de mensagens enviadas
- Agendamento de mensagens

### 7. Sistema de Suporte
- Tickets de suporte por prioridade
- Sistema de mensagens internas
- Status: aberto, em atendimento, resolvido
- Notificações de novas mensagens

### 8. Portal do Paciente
- Agendamento público 4 passos
- Visualização de consultas futuras
- Histórico básico
- Visualização de pacotes ativos

## 🔧 Configurações

### Configurações Gerais
- Nome do sistema
- Idioma e fuso horário
- Moeda padrão
- Segurança (2FA, bloqueio automático)

### Configurações da Clínica
- Dados da empresa (nome, CNPJ, endereço)
- Horário de funcionamento
- Dias da semana atendidos
- Duração padrão das consultas

### Configurações de Notificação
- Email: confirmações, lembretes, cancelamentos
- WhatsApp: templates e envios
- Integrações: API e webhooks

## 📈 Relatórios Disponíveis

### Relatórios de Pacientes
- Total de pacientes ativos/inativos
- Taxa de retorno
- Média de idade
- Distribuição por faixa etária

### Relatórios de Consultas
- Total por período
- Serviços mais solicitados
- Status das consultas
- Taxa de ocupação

### Relatórios Financeiros
- Receita por período
- Despesas por categoria
- Lucro líquido
- Ticket médio
- ROIC

## 🔒 Segurança

### Medidas Implementadas
- Isolamento de dados por clínica
- Autenticação baseada em sessão
- Logout automático por inatividade
- Validacão de dados no frontend
- Sanitização de inputs

### Recomendações Adicionais
- Implementar HTTPS obrigatório
- Configurar CORS adequadamente
- Implementar rate limiting
- Adicionar logs de auditoria

## 🚀 Próximos Passos e Melhorias

### Funcionalidades Planejadas
1. **Automação Completa WhatsApp**
   - Envio automático de lembretes
   - Confirmações via botão
   - Integração com API oficial

2. **Sistema de Assinaturas**
   - Planos mensais/anuais
   - Gestão de pagamentos recorrentes
   - Trial gratuito

3. **App Mobile**
   - Aplicativo PWA
   - Notificações push
   - Acesso offline

4. **Inteligência Artificial**
   - Previsão de no-shows
   - Sugestões de horários
   - Análise de churn

5. **Integrações Adicionais**
   - Google Calendar
   - Calendly
   - Sistemas de pagamento
   - ERPs e contabilidade

## 📞 Suporte Técnico

### Documentação Adicional
- [Documentação da API](link-para-api-docs)
- [Guia de Instalação Detalhado](link-para-guia)
- [FAQ - Perguntas Frequentes](link-para-faq)

### Contato
- **Email**: suporte@agendahealth.com
- **WhatsApp**: (00) 00000-0000
- **Sistema de Tickets**: Disponível no próprio sistema

## 📄 Licença

Este sistema é proprietário e desenvolvido exclusivamente para uso comercial. Todos os direitos reservados.

## 🏆 Agradecimentos

- Tailwind CSS pela excelente ferramenta de estilização
- Chart.js pelos gráficos interativos
- Font Awesome pelos ícones
- Comunidade de desenvolvimento web

---

**Última Atualização**: Março 2026
**Versão**: 1.0.0
**Status**: Produção Ready 🚀