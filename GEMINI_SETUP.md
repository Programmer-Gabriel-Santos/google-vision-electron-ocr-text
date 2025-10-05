# Configuração do Google Gemini

Este guia explica como configurar a API do Google Gemini para melhorar automaticamente o texto extraído das imagens.

## 🔑 Como obter a chave da API do Gemini

1. **Acesse o Google AI Studio**
   - Vá para [https://aistudio.google.com/](https://aistudio.google.com/)
   - Faça login com sua conta Google

2. **Crie uma nova chave de API**
   - Clique em "Get API Key" no menu lateral
   - Clique em "Create API Key"
   - Escolha o projeto do Google Cloud (mesmo usado para Vision API)
   - Copie a chave gerada

3. **Adicione a chave ao arquivo de configuração**
   - Abra o arquivo `api-vision.json`
   - Adicione a linha: `"gemini_api_key": "SUA_CHAVE_AQUI"`
   - Substitua `SUA_CHAVE_AQUI` pela chave copiada

## 📝 Exemplo de arquivo api-vision.json completo

```json
{
  "type": "service_account",
  "project_id": "seu-projeto-id",
  "private_key_id": "sua-private-key-id",
  "private_key": "-----BEGIN PRIVATE KEY-----\nSUA_PRIVATE_KEY_AQUI\n-----END PRIVATE KEY-----\n",
  "client_email": "sua-conta-servico@seu-projeto-id.iam.gserviceaccount.com",
  "client_id": "seu-client-id",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/sua-conta-servico%40seu-projeto-id.iam.gserviceaccount.com",
  "gemini_api_key": "AIzaSyC...sua-chave-aqui"
}
```

## ⚙️ Funcionamento

- **Com Gemini ativado**: O texto é extraído com Vision API e depois melhorado com Gemini
- **Sem Gemini**: Apenas o texto original do Vision API é exibido
- **Toggle na interface**: Você pode ativar/desativar o Gemini a qualquer momento

## 🔧 Solução de Problemas

### Erro: "Cliente Gemini não inicializado"
- Verifique se a chave `gemini_api_key` está presente no arquivo `api-vision.json`
- Confirme se a chave está correta e válida

### Erro: "API key not valid"
- Verifique se a chave foi copiada corretamente
- Confirme se a API do Gemini está ativada no Google Cloud Console
- Verifique se a chave tem as permissões necessárias

### Processamento lento
- O Gemini pode demorar alguns segundos para processar textos longos
- Textos muito longos podem ter limitações de tamanho

## 💡 Dicas

- O Gemini funciona melhor com textos em português e inglês
- Para textos muito técnicos, o Gemini pode não melhorar significativamente
- Você pode comparar o texto original com o melhorado na interface
- O toggle permite desativar o Gemini se houver problemas
