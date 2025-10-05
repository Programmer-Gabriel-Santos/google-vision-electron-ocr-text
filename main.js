const { app, BrowserWindow, ipcMain, dialog, screen } = require('electron');
const path = require('path');
const fs = require('fs');
const vision = require('@google-cloud/vision');
const { GoogleGenAI } = require('@google/genai');

// Carrega o JSON da conta de serviço
const keyPath = path.join(__dirname, 'api-vision.json');
let client;
let genAI;

try {
    const key = JSON.parse(fs.readFileSync(keyPath, 'utf8'));
    client = new vision.ImageAnnotatorClient({
        credentials: key,
        projectId: key.project_id,
    });

    const geminiKeyPath = path.join(__dirname, 'api-gemini.json');
    const geminiKey = JSON.parse(fs.readFileSync(geminiKeyPath, 'utf8'));

    // Configuração do Gemini usando @google/genai
    if (geminiKey && geminiKey.gemini_api_key) {
        genAI = new GoogleGenAI({ apiKey: geminiKey.gemini_api_key });
    } else {
        console.warn('Chave da API do Gemini não encontrada no arquivo api-gemini.json');
    }
} catch (err) {
    console.error('Erro ao carregar credenciais da Google Vision API:', err.message);
}

let mainWindow;

function createWindow() {

    const { width, height } = screen.getPrimaryDisplay().workAreaSize;

    mainWindow = new BrowserWindow({
        width,
        height,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')
        },
        icon: path.join(__dirname, 'assets/icon.png'), // opcional
        title: 'Google Vision OCR'
    });

    mainWindow.loadFile('index.html');

    // Abre DevTools em modo desenvolvimento
    if (process.argv.includes('--dev')) {
        mainWindow.webContents.openDevTools();
    }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});

// Função para melhorar o texto com Gemini
async function improveTextWithGemini(text, recordType) {
    if (!genAI) {
        throw new Error('Cliente Gemini não inicializado. Verifique a chave da API do Gemini no arquivo api-vision.json');
    }

    try {
       
        const subjectByType = {
            nascimento: 'da criança/pessoa registrada',
            casamento: 'dos noivos',
            obito: 'da pessoa falecida'
        };

        const subject = subjectByType[recordType] || subjectByType.nascimento;

        const prompt = `analise o seguinte texto extraído de uma imagem, o texto pertence a 
        um dos livros do cartório de Registri Civil de Ipojuca-PE. 
        O texto pode ter erros de OCR, palavras incompletas, erros ortográficos e problemas de formatação.
        Mantenha o significado original, mas corrija a ortografia, gramática e formatação.
        Se houver palavras que não fazem sentido, tente inferir o que deveria ser baseado no contexto.
        Retorne apenas o nome ${subject}, sem explicações adicionais e sem acentos ortográficos.

        Texto original:
        ${text}`;

        const response = await genAI.models.generateContent({
             model: "gemini-2.5-flash",
             contents: prompt 
            });
        // const response = result;
        return response
    } catch (error) {
        console.error('Erro ao processar texto com Gemini:', error);
        throw new Error('Erro ao melhorar o texto: ' + error.message);
    }
}

// IPC handlers
ipcMain.handle('select-file', async () => {
    const result = await dialog.showOpenDialog(mainWindow, {
        properties: ['openFile'],
        filters: [
            { name: 'Imagens', extensions: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff', 'tif', 'webp'] },
            { name: 'Todos os arquivos', extensions: ['*'] }
        ]
    });
    
    if (!result.canceled && result.filePaths.length > 0) {
        return result.filePaths[0];
    }
    return null;
});

ipcMain.handle('process-image', async (event, imagePath, recordType = 'nascimento') => {
    if (!client) {
        throw new Error('Cliente Google Vision não inicializado. Verifique o arquivo api-vision.json');
    }

    try {
        // Verifica se o arquivo existe
        if (!fs.existsSync(imagePath)) {
            throw new Error(`Arquivo não encontrado: ${imagePath}`);
        }

        console.log('Processando imagem:', imagePath);

        // Processa com Google Vision
        const [result] = await client.documentTextDetection({
            image: { source: { filename: imagePath } },
            imageContext: { languageHints: ['pt', 'en'] } // português e inglês
        });

        let extractedText = result.fullTextAnnotation ? result.fullTextAnnotation.text : 'Nenhum texto detectado';
        let improvedText = extractedText;

        // Melhora o texto com Gemini se disponível
        if (extractedText !== 'Nenhum texto detectado' && genAI) {
            try {
                console.log('Melhorando texto com Gemini...');
                improvedText = await improveTextWithGemini(extractedText, recordType);
                console.log('Texto melhorado com sucesso: \n', improvedText.text);
            } catch (geminiError) {
                console.warn('Erro ao melhorar texto com Gemini:', geminiError.message);
                // Continua com o texto original se o Gemini falhar
            }
        }

        return {
            success: true,
            text: improvedText.text,
            // originalText: extractedText,
            improved: !!genAI && extractedText !== 'Nenhum texto detectado',
            // fullResult: result
        };
    } catch (err) {
        console.error('Erro no processamento:', err);
        return {
            success: false,
            error: err.message
        };
    }
});
