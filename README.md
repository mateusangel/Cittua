# Gerenciamento de contas

## Descrição do projeto

Projeto para a plataforma de gerenciamento de contas do Cittua

## Como rodar o projeto localmente

### 1. Instalar o NVM (Node Version Manager)

Primeiro, você precisa instalar o NVM para gerenciar diferentes versões do Node.js em sua máquina. Siga este link para baixar o instalador do NVM para Windows: (https://github.com/coreybutler/nvm-windows/releases).

### 2. Instalar Node.js

Após instalar o NVM, abra um novo terminal e digite os seguintes comandos:

```
nvm install 18.18.2
```
Isso instalará a versão específica do Node.js (18.18.2). Em seguida, defina a versão recém-instalada como a versão ativa:

```
nvm use 18.18.2
```
Verifique se a instalação foi bem sucedida e se a versão correta foi selecionada digitando:

```
node --version
```

### 3. Instalar os pacotes do projeto
```
npm install
```
ou
```
yarn install
```

### 4. Inicializar projeto
```
npm run dev
```
ou
```
yarn dev
```