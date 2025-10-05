// Elementos da interface
const uploadArea = document.getElementById('uploadArea');
const selectFileBtn = document.getElementById('selectFileBtn');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const removeFile = document.getElementById('removeFile');
const processBtn = document.getElementById('processBtn');
const recordTypeSelect = document.getElementById('recordType');
const useGeminiToggle = document.getElementById('useGeminiToggle');
const resultSection = document.getElementById('resultSection');
const textOutput = document.getElementById('textOutput');
const copyBtn = document.getElementById('copyBtn');
const loadingSection = document.getElementById('loadingSection');
const errorSection = document.getElementById('errorSection');
const errorMessage = document.getElementById('errorMessage');
const retryBtn = document.getElementById('retryBtn');

// Estado da aplicação
let selectedFile = null;

// Controle do estado de processamento do botão
function setProcessingState(isProcessing) {
    if (isProcessing) {
        processBtn.disabled = true;
        processBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...';
        return;
    }
    processBtn.disabled = selectedFile ? false : true;
    processBtn.innerHTML = '<i class="fas fa-magic"></i> Processar Imagem';
}

// Event listeners
selectFileBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // evita que o clique no botão borbulhe para a uploadArea e dispare outro diálogo
    selectFile();
});
removeFile.addEventListener('click', clearFile);
processBtn.addEventListener('click', processImage);
copyBtn.addEventListener('click', copyText);
retryBtn.addEventListener('click', retryProcess);

// Drag and drop
uploadArea.addEventListener('dragover', handleDragOver);
uploadArea.addEventListener('dragleave', handleDragLeave);
uploadArea.addEventListener('drop', handleDrop);
uploadArea.addEventListener('click', selectFile);

// Função para selecionar arquivo
async function selectFile() {
    try {
        const filePath = await window.electronAPI.selectFile();
        if (filePath) {
            const fileName = filePath.split('/').pop();
            setSelectedFile(filePath, fileName);
        }
    } catch (error) {
        showError('Erro ao selecionar arquivo: ' + error.message);
    }
}

// Função para definir arquivo selecionado
function setSelectedFile(filePath, name) {
    selectedFile = filePath;
    fileName.textContent = name;
    fileInfo.style.display = 'flex';
    processBtn.disabled = false;
    hideAllSections();
}

// Função para limpar arquivo selecionado
function clearFile() {
    selectedFile = null;
    fileInfo.style.display = 'none';
    processBtn.disabled = true;
    hideAllSections();
}

// Função para processar imagem
async function processImage() {
    if (!selectedFile) return;

    // desativa o botão e mostra spinner
    setProcessingState(true);
    showLoading();
    
    try {
        const recordType = recordTypeSelect ? recordTypeSelect.value : 'nascimento';
        const result = await window.electronAPI.processImage(selectedFile, recordType);
        
        if (result?.success) {
            showResult(result.text, result.improved);
        } else {
            showError(result.error);
        }
    } catch (error) {
        showError('Erro no processamento: ' + error.message);
    } finally {
        // reativa o botão e restaura texto
        setProcessingState(false);
    }
}

// Função para mostrar resultado
function showResult(text, improved) {
    let resultText = text || 'Nenhum texto detectado na imagem.';
    
    // Adiciona informações sobre o processamento
    if (improved && text) {
        resultText = `✨ Dados extraídos:\n\n${text}\n\n---\n\n`;
    }
    
    textOutput.textContent = resultText;
    resultSection.style.display = 'block';
    hideAllSections(['resultSection']);
}

// Função para mostrar erro
function showError(message) {
    errorMessage.textContent = message;
    errorSection.style.display = 'block';
    hideAllSections(['errorSection']);
}

// Função para mostrar loading
function showLoading() {
    loadingSection.style.display = 'block';
    hideAllSections(['loadingSection']);
}

// Função para esconder todas as seções exceto as especificadas
function hideAllSections(except = []) {
    const sections = ['resultSection', 'loadingSection', 'errorSection'];
    sections.forEach(section => {
        if (!except.includes(section)) {
            document.getElementById(section).style.display = 'none';
        }
    });
}

// Função para copiar texto
async function copyText() {
    const originalHTML = copyBtn.innerHTML;
    copyBtn.disabled = true;
    copyBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Copiando...';
    try {
        await navigator.clipboard.writeText(textOutput.textContent);

        // Feedback visual de sucesso
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copiado!';
        copyBtn.style.background = '#48bb78';

        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
            copyBtn.style.background = '#667eea';
            copyBtn.disabled = false;
        }, 2000);
    } catch (error) {
        copyBtn.innerHTML = originalHTML;
        copyBtn.disabled = false;
        showError('Erro ao copiar texto: ' + error.message);
    }
}

// Função para tentar novamente
function retryProcess() {
    hideAllSections();
    if (selectedFile) {
        processImage();
    }
}

// Drag and drop handlers
function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        const fileName = file.name;
        const filePath = file.path;
        
        // Verificar se é um arquivo de imagem
        const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff', 'tif', 'webp'];
        const fileExtension = fileName.split('.').pop().toLowerCase();
        
        if (imageExtensions.includes(fileExtension)) {
            setSelectedFile(filePath, fileName);
        } else {
            showError('Por favor, selecione um arquivo de imagem válido.');
        }
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    console.log('Google Vision OCR App iniciado');
});
