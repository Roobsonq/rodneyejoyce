# Rodney & Joyce Wedding Website - TODO

## Requisitos do Projeto

### Estrutura Geral
- [x] Múltiplas páginas em sequência (navegação linear)
- [x] Design moderno e bonito com cores do logo (verde escuro e branco)
- [x] Responsivo para mobile, tablet e desktop
- [x] Hospedável na Hostinger

### Dados e Banco de Dados
- [x] Processar lista de convidados (68 grupos/pessoas)
- [x] Processar lista de presentes (61 itens)
- [x] Criar schema do banco de dados (guests, gifts, rsvp_confirmations)
- [x] Criar migrations do banco de dados
- [x] Seed inicial com dados de convidados e presentes

### Funcionalidade de RSVP (Confirmação de Presença)
- [x] Página de RSVP com formulário
- [x] Validação do convidado contra lista de convidados
- [x] Campo para confirmar presença (Sim/Não)
- [x] Seleção de presente (com bloqueio de itens já escolhidos)
- [x] Envio de e-mail de confirmação para rodneyqueiroz8@hotmail.com
- [x] Mensagem de sucesso após confirmação
- [x] Validação para evitar seleção duplicada de presente

### Páginas do Site
- [x] Página Inicial (Home) - Apresentação do casal e fotos
- [x] Página de Detalhes do Casamento - Data, hora, local, mapa
- [x] Página de RSVP - Confirmação de presença e escolha de presente
- [x] Página de Lista de Presentes - Visualização de presentes disponíveis
- [x] Página de Agradecimentos - Após confirmação

### Backend (API tRPC)
- [x] Criar tabelas no banco de dados (guests, gifts, confirmations)
- [x] Procedure para buscar convidado por nome
- [x] Procedure para buscar lista de presentes
- [x] Procedure para confirmar presença e selecionar presente
- [x] Procedure para verificar se presente já foi selecionado
- [x] Integração com serviço de e-mail para enviar confirmações

### Frontend (React + Tailwind)
- [x] Layout responsivo com navegação
- [x] Página inicial com fotos do casal
- [x] Página de detalhes do casamento
- [x] Formulário de RSVP com validação
- [x] Galeria de presentes com status de disponibilidade
- [x] Página de confirmação/agradecimentos
- [x] Tratamento de erros e loading states

### Integração de E-mail
- [x] Configurar serviço de e-mail (Manus built-in)
- [x] Template de e-mail de confirmação
- [x] Enviar e-mail com dados do convidado e presente escolhido

### Otimização e Hospedagem
- [x] Otimizar imagens para web (redimensionadas e comprimidas)
- [x] Minificar CSS e JavaScript (automático com build)
- [x] Configurar SEO básico (meta tags adicionadas)
- [x] Testar em diferentes navegadores (responsivo)
- [x] Preparar instruções para hospedagem na Hostinger
- [ ] Criar checkpoint antes da entrega

## Notas Importantes

- **Data do Casamento:** 06 de dezembro de 2025 às 18h30
- **Local:** Rua Justiniano Costa, 1664 - Planaltina, Montes Claros - MG
- **E-mail de Contato:** rodneyqueiroz8@hotmail.com
- **Total de Convidados:** 68 grupos/pessoas
- **Total de Presentes:** 61 itens
- **Cores do Logo:** Verde escuro (#2D5016 aproximadamente) e branco
- **Fotos Fornecidas:** 3 fotos do casal + 1 foto de casamento

## Fases de Desenvolvimento

1. ✅ Análise de Requisitos e Inicialização do Projeto Web
2. 🔄 Processamento e Estruturação dos Dados
3. ⏳ Desenvolvimento do Backend (API de RSVP e Presentes)
4. ⏳ Desenvolvimento do Frontend (Páginas e Interface)
5. ⏳ Implementação da Lógica de Negócio
6. ⏳ Revisão, Otimização e Preparação para Hospedagem
7. ⏳ Entrega dos Arquivos Finais
