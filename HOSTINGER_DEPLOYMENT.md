# Guia de Hospedagem na Hostinger - Rodney & Joyce Wedding Website

## 📋 Informações do Projeto

- **Nome do Projeto:** Rodney & Joyce - Wedding Website
- **Tecnologia:** Node.js + React + Express + MySQL
- **Tipo de Hospedagem Recomendada:** Hostinger VPS ou Hostinger Cloud Hosting
- **Requisitos Mínimos:** Node.js 18+, MySQL 5.7+

## 🚀 Passo a Passo para Hospedagem

### 1. Preparar o Projeto para Deploy

O projeto já está otimizado e pronto para produção. Ele inclui:
- ✅ Build automático com Vite
- ✅ Banco de dados MySQL
- ✅ API tRPC com autenticação
- ✅ Páginas responsivas
- ✅ Integração de e-mail

### 2. Opção A: Hostinger VPS (Recomendado)

#### Passo 1: Acessar Hostinger e Criar um VPS
1. Acesse [hostinger.com.br](https://www.hostinger.com.br)
2. Clique em "VPS" no menu principal
3. Escolha um plano (recomendado: 2GB RAM mínimo)
4. Complete a compra e acesse o painel de controle

#### Passo 2: Conectar via SSH
```bash
ssh root@SEU_IP_DO_VPS
```

#### Passo 3: Instalar Dependências
```bash
# Atualizar sistema
apt update && apt upgrade -y

# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs

# Instalar MySQL
apt install -y mysql-server

# Instalar PM2 (gerenciador de processos)
npm install -g pm2

# Instalar Nginx (servidor web)
apt install -y nginx
```

#### Passo 4: Configurar Banco de Dados
```bash
# Acessar MySQL
mysql -u root

# Criar banco de dados
CREATE DATABASE rodney_joyce_wedding;
CREATE USER 'wedding_user'@'localhost' IDENTIFIED BY 'SENHA_SEGURA';
GRANT ALL PRIVILEGES ON rodney_joyce_wedding.* TO 'wedding_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### Passo 5: Fazer Upload do Projeto
```bash
# Criar diretório do projeto
mkdir -p /var/www/rodney-joyce-wedding
cd /var/www/rodney-joyce-wedding

# Copiar arquivos do projeto (use Git ou SCP)
# Opção 1: Com Git
git clone SEU_REPOSITORIO .

# Opção 2: Com SCP (do seu computador)
scp -r /caminho/local/rodney_joyce_wedding/* root@SEU_IP:/var/www/rodney-joyce-wedding/
```

#### Passo 6: Instalar Dependências do Projeto
```bash
cd /var/www/rodney-joyce-wedding
npm install
```

#### Passo 7: Configurar Variáveis de Ambiente
Crie um arquivo `.env` com as seguintes variáveis:

```env
DATABASE_URL="mysql://wedding_user:SENHA_SEGURA@localhost:3306/rodney_joyce_wedding"
JWT_SECRET="GERAR_UMA_CHAVE_ALEATORIA_SEGURA"
NODE_ENV="production"
PORT=3000
```

#### Passo 8: Executar Migrações do Banco de Dados
```bash
npm run db:push
```

#### Passo 9: Build do Projeto
```bash
npm run build
```

#### Passo 10: Iniciar com PM2
```bash
pm2 start "npm run start" --name "wedding-site"
pm2 startup
pm2 save
```

#### Passo 11: Configurar Nginx como Proxy Reverso
```bash
# Criar arquivo de configuração
nano /etc/nginx/sites-available/rodney-joyce

# Adicionar o seguinte conteúdo:
server {
    listen 80;
    server_name seu-dominio.com.br;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Ativar o site
ln -s /etc/nginx/sites-available/rodney-joyce /etc/nginx/sites-enabled/

# Testar configuração
nginx -t

# Reiniciar Nginx
systemctl restart nginx
```

#### Passo 12: Configurar SSL com Let's Encrypt
```bash
# Instalar Certbot
apt install -y certbot python3-certbot-nginx

# Obter certificado
certbot --nginx -d seu-dominio.com.br

# Renovação automática
systemctl enable certbot.timer
```

### 3. Opção B: Hostinger Cloud Hosting

Se preferir uma solução mais gerenciada:

1. Acesse Hostinger e escolha "Cloud Hosting"
2. Escolha um plano
3. Acesse o cPanel
4. Crie um banco de dados MySQL
5. Faça upload dos arquivos via FTP/SFTP
6. Configure as variáveis de ambiente
7. Execute as migrações

## 📊 Configurações Importantes

### Variáveis de Ambiente Necessárias

```env
# Banco de Dados
DATABASE_URL=mysql://usuario:senha@host:3306/database

# Segurança
JWT_SECRET=sua-chave-secreta-aleatoria

# Aplicação
NODE_ENV=production
PORT=3000
```

## 🔒 Segurança

1. **Sempre use HTTPS** - Configure SSL/TLS com Let's Encrypt
2. **Senhas Fortes** - Use senhas complexas para o banco de dados
3. **Firewall** - Configure firewall para permitir apenas portas necessárias (80, 443)
4. **Backups** - Configure backups automáticos do banco de dados
5. **Monitoramento** - Use ferramentas de monitoramento para alertas

## 🆘 Troubleshooting

### Erro de Conexão com Banco de Dados
```bash
# Verificar se MySQL está rodando
systemctl status mysql

# Verificar conexão
mysql -u wedding_user -p -h localhost rodney_joyce_wedding
```

### Erro 502 Bad Gateway
```bash
# Verificar se a aplicação está rodando
pm2 status

# Ver logs
pm2 logs wedding-site
```

### Porta 3000 Não Acessível
```bash
# Verificar se a porta está aberta
netstat -tlnp | grep 3000

# Abrir porta no firewall
ufw allow 3000
```

## 📞 Suporte

Para dúvidas sobre hospedagem na Hostinger:
- Acesse: https://www.hostinger.com.br/suporte
- Ou entre em contato: rodneyqueiroz8@hotmail.com

## ✅ Checklist Final

- [ ] Domínio configurado
- [ ] SSL/HTTPS ativo
- [ ] Banco de dados criado e populado
- [ ] Variáveis de ambiente configuradas
- [ ] Aplicação rodando em produção
- [ ] Backups automáticos configurados
- [ ] E-mails de confirmação funcionando
- [ ] Testes de RSVP realizados
- [ ] Página inicial carregando corretamente
- [ ] Navegação funcionando em mobile

---

**Última atualização:** 06 de Novembro de 2025
**Versão:** 1.0
