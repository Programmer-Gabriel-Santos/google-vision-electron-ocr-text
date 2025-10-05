# Google Vision OCR - Aplicativo Electron

Um aplicativo desktop moderno para extrair texto de imagens usando a Google Vision API, construído com Electron.

## 🚀 Funcionalidades

- Interface moderna e intuitiva
- Suporte a múltiplos formatos de imagem (JPEG, PNG, GIF, BMP, TIFF, WEBP)
- Drag & drop para seleção de arquivos
- Processamento de texto manuscrito e impresso com Google Vision API
- **Melhoria automática do texto com Google Gemini AI**
- Correção de erros ortográficos e gramaticais
- Detecção de idioma (Português e Inglês)
- Cópia fácil do texto extraído
- Feedback visual durante o processamento
- Toggle para ativar/desativar melhoria com IA

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- Conta Google Cloud Platform
- Chave de API do Google Vision

## 🛠️ Instalação

1. **Clone ou baixe o projeto**
   ```bash
   cd google-vision
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure as APIs do Google**
   - Acesse o [Google Cloud Console](https://console.cloud.google.com/)
   - Crie um novo projeto ou selecione um existente
   - **Ative a API do Google Vision**
   - **Ative a API do Google Gemini** (Generative AI)
   - Crie uma conta de serviço e baixe o arquivo JSON
   - Obtenha uma chave de API do Gemini
   - Renomeie o arquivo para `api-vision.json` e coloque na raiz do projeto
   - Adicione a chave do Gemini no arquivo JSON: `"gemini_api_key": "SUA_CHAVE_AQUI"`

4. **Execute o aplicativo**
   ```bash
   npm start
   ```

## 📁 Estrutura do Projeto

```
google-vision/
├── main.js              # Processo principal do Electron
├── preload.js           # Script de pré-carregamento
├── index.html           # Interface do usuário
├── styles.css           # Estilos da interface
├── renderer.js          # Lógica do frontend
├── package.json         # Configurações do projeto
├── api-vision.json      # Credenciais da Google Vision (não versionado)
└── README.md           # Este arquivo
```

## 🎯 Como Usar

1. **Inicie o aplicativo** executando `npm start`
2. **Selecione uma imagem** clicando em "Escolher Arquivo" ou arrastando e soltando
3. **Clique em "Processar Imagem"** para extrair o texto
4. **Copie o resultado** usando o botão "Copiar" se necessário

## 🔧 Desenvolvimento

Para executar em modo de desenvolvimento com DevTools:

```bash
npm run dev
```

## 📝 Formatos Suportados

- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- BMP (.bmp)
- TIFF (.tiff, .tif)
- WEBP (.webp)

## ⚠️ Notas Importantes

- Certifique-se de que o arquivo `api-vision.json` está na raiz do projeto
- O arquivo de credenciais deve ter as permissões necessárias para a Google Vision API
- Imagens muito grandes podem demorar mais para processar
- A qualidade da extração de texto depende da qualidade da imagem

## 🐛 Solução de Problemas

### Erro: "Cliente Google Vision não inicializado"
- Verifique se o arquivo `api-vision.json` existe e está correto
- Confirme se as credenciais têm as permissões necessárias

### Erro: "Arquivo não encontrado"
- Verifique se o arquivo de imagem existe e é acessível
- Tente selecionar o arquivo novamente

### Processamento lento
- Imagens muito grandes podem demorar mais
- Verifique sua conexão com a internet
- A Google Vision API tem limites de taxa

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.
