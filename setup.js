#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Configurando Google Vision OCR App...\n');

// Verificar se o Node.js está instalado
const nodeVersion = process.version;
console.log(`✅ Node.js ${nodeVersion} detectado`);

// Verificar se o package.json existe
if (!fs.existsSync('package.json')) {
    console.error('❌ package.json não encontrado. Execute este script na pasta do projeto.');
    process.exit(1);
}

// Verificar se o api-vision.json existe
if (!fs.existsSync('api-vision.json')) {
    console.log('⚠️  Arquivo api-vision.json não encontrado.');
    console.log('📋 Para configurar a Google Vision API:');
    console.log('   1. Acesse https://console.cloud.google.com/');
    console.log('   2. Crie um projeto ou selecione um existente');
    console.log('   3. Ative a Google Vision API');
    console.log('   4. Crie uma conta de serviço');
    console.log('   5. Baixe o arquivo JSON de credenciais');
    console.log('   6. Renomeie para "api-vision.json" e coloque nesta pasta\n');
} else {
    console.log('✅ Arquivo api-vision.json encontrado');
}

// Verificar se node_modules existe
if (!fs.existsSync('node_modules')) {
    console.log('📦 Instalando dependências...');
    const { execSync } = require('child_process');
    try {
        execSync('npm install', { stdio: 'inherit' });
        console.log('✅ Dependências instaladas com sucesso\n');
    } catch (error) {
        console.error('❌ Erro ao instalar dependências:', error.message);
        process.exit(1);
    }
} else {
    console.log('✅ Dependências já instaladas\n');
}

console.log('🎉 Configuração concluída!');
console.log('▶️  Execute "npm start" para iniciar o aplicativo');
console.log('🔧 Execute "npm run dev" para modo de desenvolvimento\n');

console.log('📚 Para mais informações, consulte o README.md');
