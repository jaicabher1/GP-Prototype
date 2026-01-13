// DOM Elements
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const uploadSection = document.getElementById('upload-section');
const resultsSection = document.getElementById('results-section');
const uploadProgress = document.getElementById('upload-progress');
const progressBar = document.getElementById('progress-bar');
const variantsTableBody = document.getElementById('variants-table-body');
const toggleBenign = document.getElementById('toggle-benign');
const chatbot = document.getElementById('chatbot');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');

// Mock Data for Variants
const mockVariants = [
    {
        id: 'rs113993960',
        gene: 'CFTR',
        variant: 'c.1521_1523delCTT',
        classification: 'Patogénica',
        type: 'red',
        phenotype: 'Fibrosis Quística',
        clinvar: 'https://www.ncbi.nlm.nih.gov/clinvar/'
    },
    {
        id: 'rs121908746',
        gene: 'BRCA1',
        variant: 'c.5266dupC',
        classification: 'Patogénica',
        type: 'red',
        phenotype: 'Cáncer de Mama Hereditario',
        clinvar: '#'
    },
    {
        id: 'rs6005',
        gene: 'F5',
        variant: 'c.1601G>A',
        classification: 'Incierta (VUS)',
        type: 'yellow',
        phenotype: 'Trombofilia (Factor V Leiden)',
        clinvar: '#'
    },
    {
        id: 'rs558239',
        gene: 'GJB2',
        variant: 'c.101T>C',
        classification: 'Probablemente Benigna',
        type: 'green',
        phenotype: 'Sordera Autosómica',
        clinvar: '#'
    },
    {
        id: 'rs123456',
        gene: 'MTHFR',
        variant: 'c.677C>T',
        classification: 'Benigna',
        type: 'green',
        phenotype: 'Metabolismo Folato',
        clinvar: '#'
    }
];

// Event Listeners for Upload
dropZone.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', handleUpload);
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = '#4A8596';
});
dropZone.addEventListener('dragleave', () => {
    dropZone.style.borderColor = '#5C9BAD';
});
dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = '#5C9BAD';
    const files = e.dataTransfer.files;
    if (files.length) handleUpload({ target: { files } });
});

// Toggle Benign Logic
toggleBenign.addEventListener('change', renderTable);

function handleUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Show Progress
    document.querySelector('#file-name').textContent = file.name;
    document.querySelector('.upload-zone').classList.add('hidden');
    uploadProgress.classList.remove('hidden');

    // Read file content to identify which sample it is
    const reader = new FileReader();
    reader.onload = function (event) {
        const content = event.target.result;

        // Identify patient based on file content
        if (content.includes('SEQ_ID001_CTRL')) {
            currentPatientFile = 'control_negativo.fastq';
        } else if (content.includes('AGCTTTTCATTCTGACTGCAACGGGCAATATGTCTCTGTGTGGATTAAAAAAAGAGTGTCTGATAGCAGC')) {
            currentPatientFile = 'paciente_maria.fastq';
        } else if (content.includes('GATTTGGGGTTCAAAGCAGTATCGATCAAATAGTAAATCCATTTGTTCAACTCACAGTTT')) {
            currentPatientFile = 'paciente_juan.fastq';
        } else {
            // Fallback to filename detection
            currentPatientFile = file.name.includes('juan') ? 'paciente_juan.fastq' :
                file.name.includes('maria') ? 'paciente_maria.fastq' :
                    file.name.includes('control') ? 'control_negativo.fastq' :
                        'paciente_juan.fastq';
        }

        // Simulate Processing Steps
        let progress = 0;
        const interval = setInterval(() => {
            progress += 2; // Speed up specific for demo
            progressBar.style.width = `${progress}%`;

            // Update Steps Visuals
            if (progress > 30) activateStep(1);
            if (progress > 60) activateStep(2);
            if (progress > 90) activateStep(3);

            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(showResults, 800);
            }
        }, 50);
    };

    reader.readAsText(file);
}

function activateStep(stepNum) {
    const step = document.getElementById(`step-${stepNum}`);
    step.classList.add('active');
    step.classList.remove('waiting');
}

function showResults() {
    uploadSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');
    resultsSection.classList.add('fade-in');

    // Simulate finding data
    renderTable();

    // Trigger Chatbot Greeting
    setTimeout(() => {
        if (chatbot.classList.contains('closed')) {
            toggleChat(); // Auto open to show help
        }
    }, 2000);
}

function renderTable() {
    variantsTableBody.innerHTML = '';
    const showBenign = toggleBenign.checked;

    // Get current patient data
    const pData = patientsDatabase[currentPatientFile] || patientsDatabase['paciente_juan.fastq'];
    const variants = pData.variants;

    variants.forEach(v => {
        if (v.type === 'green' && !showBenign) return;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><span class="tag ${v.type}" data-tooltip="${getTooltipText(v.type)}">
                ${getIcon(v.type)} ${v.classification}
            </span></td>
            <td><strong>${v.gene}</strong></td>
            <td>${v.variant} <small>(${v.id || 'N/A'})</small></td>
            <td>${v.classification}</td>
            <td>${v.phenotype}</td>
            <td>
                <button class="btn-secondary btn-sm" onclick="openClinVarModal('${v.id || v.gene}')"><i class="fa-solid fa-eye"></i> Ver Detalle</button>
            </td>
        `;
        variantsTableBody.appendChild(row);
    });

    // Show message if no variants to display
    if (variantsTableBody.children.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="6" style="text-align:center; color:#999; padding: 2rem;">No hay variantes para mostrar con los filtros actuales</td>';
        variantsTableBody.appendChild(row);
    }

    // Initialize tooltips after rendering
    initializeTooltips();
}

/* Tooltip System */
let tooltipElement = null;

function initializeTooltips() {
    // Create tooltip element if it doesn't exist
    if (!tooltipElement) {
        tooltipElement = document.createElement('div');
        tooltipElement.className = 'custom-tooltip';
        document.body.appendChild(tooltipElement);
    }

    // Add event listeners to all tags
    document.querySelectorAll('.tag[data-tooltip]').forEach(tag => {
        tag.addEventListener('mouseenter', showTooltip);
        tag.addEventListener('mouseleave', hideTooltip);
        tag.addEventListener('mousemove', updateTooltipPosition);
    });
}

function showTooltip(e) {
    const text = e.currentTarget.getAttribute('data-tooltip');
    if (!text) return;

    tooltipElement.textContent = text;
    tooltipElement.classList.add('show');
    updateTooltipPosition(e);
}

function hideTooltip() {
    tooltipElement.classList.remove('show');
}

function updateTooltipPosition(e) {
    const tag = e.currentTarget;
    const rect = tag.getBoundingClientRect();

    // Position tooltip above the tag, centered
    const tooltipRect = tooltipElement.getBoundingClientRect();
    const left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
    const top = rect.top - tooltipRect.height - 10; // 10px gap

    tooltipElement.style.left = `${left}px`;
    tooltipElement.style.top = `${top}px`;
}

function getIcon(type) {
    if (type === 'red') return '<i class="fa-solid fa-triangle-exclamation"></i>';
    if (type === 'yellow') return '<i class="fa-solid fa-circle-question"></i>';
    return '<i class="fa-solid fa-check-circle"></i>';
}

function getTooltipText(type) {
    if (type === 'red') return 'Patogénica: Requiere atención clínica inmediata';
    if (type === 'yellow') return 'VUS: Variante de Significado Incierto - Requiere evaluación';
    return 'Benigna: Sin relevancia clínica conocida';
}

function exportReport() {
    alert("Función simulada: Generando PDF con las variantes patogénicas...");
}

/* Chatbot Logic */
function toggleChat() {
    chatbot.classList.toggle('closed');
    const icon = chatbot.querySelector('.toggle-icon');
    if (chatbot.classList.contains('closed')) {
        icon.classList.remove('fa-chevron-down');
        icon.classList.add('fa-chevron-up');
    } else {
        icon.classList.remove('fa-chevron-up');
        icon.classList.add('fa-chevron-down');
    }
}

// Support Enter key
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    chatInput.value = '';

    // Simulate thinking delay
    setTimeout(() => {
        const response = getBotResponse(text);
        addMessage(response, 'bot');
    }, 800);
}

function addMessage(text, type) {
    const div = document.createElement('div');
    div.classList.add('message', type);
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(input) {
    const lower = input.toLowerCase();

    if (lower.includes('rs121908746') || lower.includes('brca1')) {
        return "La variante rs121908746 en BRCA1 es una deleción patogénica bien documentada. Está asociada con un alto riesgo de cáncer de mama y ovario hereditario. ClinVar la clasifica con 5 estrellas (Revisada por expertos).";
    }

    if (lower.includes('rs6005') || lower.includes('f5')) {
        return "rs6005 en F5 es un VUS (Variante de Significado Incierto). Aunque altera la proteína, la evidencia clínica actual es conflictiva respecto a su impacto en la coagulación.";
    }

    if (lower.includes('hola') || lower.includes('ayuda')) {
        return "¡Hola! Puedo ayudarte a interpretar variantes, buscar en bases de datos o redactar el informe final. ¿Qué necesitas?";
    }

    return `No tengo información específica sobre "${input}" en mi base de datos local demos. ¿Quieres que busque en OMIM (simulado)?`;
}

/* ==========================================
   ADVANCED INTERACTIVITY (Distinction Grade)
   ========================================== */

/* Navigation Logic */
function switchView(viewId) {
    // Hide all views
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));

    // De-activate all nav links
    document.querySelectorAll('.main-nav li').forEach(el => el.classList.remove('active'));

    // Show target view
    const target = document.getElementById(`${viewId}-view`);
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('fade-in'); // Trigger animation
    }

    // Activate nav link
    const navLink = document.getElementById(`nav-${viewId}`);
    if (navLink) navLink.classList.add('active');
}

/* Modal Logic */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('hidden');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('hidden');
}

// Close modal on click outside
window.onclick = function (event) {
    if (event.target.classList.contains('modal-overlay')) {
        event.target.classList.add('hidden');
    }
}

/* ClinVar Details */
function openClinVarModal(variantId) {
    // Find the variant data
    const variant = mockVariants.find(v => v.id === variantId) || mockVariants[0];

    // Populate Modal
    const content = document.getElementById('clinvar-content');
    content.innerHTML = `
        <div class="clinvar-card">
            <div class="clinvar-detail-row">
                <div class="clinvar-label">ID Variante:</div>
                <div class="clinvar-value">${variant.id}</div>
            </div>
            <div class="clinvar-detail-row">
                <div class="clinvar-label">Gen:</div>
                <div class="clinvar-value"><strong>${variant.gene}</strong> (NCBI Gene ID: 1234)</div>
            </div>
            <div class="clinvar-detail-row">
                <div class="clinvar-label">Cambio:</div>
                <div class="clinvar-value">${variant.variant}</div>
            </div>
            <div class="clinvar-detail-row">
                <div class="clinvar-label">Interpretación:</div>
                <div class="clinvar-value"><span class="tag ${variant.type}">${variant.classification}</span></div>
            </div>
            <div class="clinvar-detail-row">
                <div class="clinvar-label">Revisión:</div>
                <div class="clinvar-value">
                    <span class="star-rating">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-regular fa-star"></i>
                    </span>
                    (Practice Guideline)
                </div>
            </div>
            <div class="clinvar-detail-row">
                <div class="clinvar-label">Última Eval.:</div>
                <div class="clinvar-value">22 Oct 2025</div>
            </div>
             <div class="clinvar-detail-row">
                <div class="clinvar-label">Resumen:</div>
                <div class="clinvar-value">
                    Esta variante ha sido identificada en múltiples familias afectadas. 
                    Estudios funcionales in vitro sugieren una pérdida de función del 80%.
                    Frecuencia en población gnomAD: < 0.001%.
                </div>
            </div>
        </div>`;
    openModal('clinvar-modal');
}

/* Report Data Logic */
const patientsDatabase = {
    'paciente_juan.fastq': {
        name: 'Juan García',
        id: '99887766',
        variants: [
            {
                id: 'rs113993960',
                gene: 'CFTR',
                variant: 'c.1521_1523delCTT',
                classification: 'Patogénica',
                type: 'red',
                phenotype: 'Fibrosis Quística',
                clinvar: 'https://www.ncbi.nlm.nih.gov/clinvar/'
            },
            {
                id: 'rs121908746',
                gene: 'BRCA1',
                variant: 'c.5266dupC',
                classification: 'Patogénica',
                type: 'red',
                phenotype: 'Cáncer de Mama Hereditario',
                clinvar: '#'
            },
            {
                id: 'rs6005',
                gene: 'F5',
                variant: 'c.1601G>A',
                classification: 'Incierta (VUS)',
                type: 'yellow',
                phenotype: 'Trombofilia (Factor V Leiden)',
                clinvar: '#'
            },
            {
                id: 'rs558239',
                gene: 'GJB2',
                variant: 'c.101T>C',
                classification: 'Probablemente Benigna',
                type: 'green',
                phenotype: 'Sordera Autosómica',
                clinvar: '#'
            },
            {
                id: 'rs123456',
                gene: 'MTHFR',
                variant: 'c.677C>T',
                classification: 'Benigna',
                type: 'green',
                phenotype: 'Metabolismo Folato',
                clinvar: '#'
            }
        ],
        summary: 'Se detectaron múltiples variantes patogénicas asociadas a riesgo oncológico hereditario y fibrosis quística.',
        ref: 'GP-2026-001'
    },
    'paciente_maria.fastq': {
        name: 'María López',
        id: '11223344',
        variants: [
            {
                id: 'rs80357906',
                gene: 'BRCA2',
                variant: 'c.5946delT',
                classification: 'Probablemente Benigna',
                type: 'green',
                phenotype: 'Cáncer de Mama (Bajo Riesgo)'
            },
            {
                id: 'rs1799963',
                gene: 'F2',
                variant: 'c.97G>A',
                classification: 'Incierta (VUS)',
                type: 'yellow',
                phenotype: 'Protrombina - Riesgo Trombosis'
            },
            {
                id: 'rs1801133',
                gene: 'MTHFR',
                variant: 'c.665C>T',
                classification: 'Benigna',
                type: 'green',
                phenotype: 'Metabolismo Homocisteína'
            }
        ],
        summary: 'Se detectó una variante de significado incierto (VUS) en F2. No se encontraron variantes patogénicas. Se recomienda seguimiento rutinario.',
        ref: 'GP-2026-002'
    },
    'control_negativo.fastq': {
        name: 'Control Calidad',
        id: 'CTRL-000',
        variants: [],
        summary: 'Muestra de control negativo validada. Sin variantes reportables.',
        ref: 'GP-CTRL-00X'
    }
};

let currentPatientFile = 'paciente_juan.fastq'; // Default

/* Export Logic */
function openExportModal() {
    openModal('export-modal');
}

function prepareReportData() {
    const pData = patientsDatabase[currentPatientFile] || patientsDatabase['paciente_juan.fastq'];

    // Fill Template
    document.getElementById('report-patient-name').textContent = pData.name;
    document.getElementById('report-patient-id').textContent = pData.id;
    document.getElementById('report-ref').textContent = pData.ref;
    document.getElementById('report-summary').textContent = pData.summary;

    const tbody = document.getElementById('report-variants-body');
    tbody.innerHTML = '';

    if (pData.variants.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:#999;">Sin variantes detectadas</td></tr>';
    } else {
        pData.variants.forEach(v => {
            const row = `
                <tr>
                    <td><strong>${v.gene}</strong></td>
                    <td>${v.variant}</td>
                    <td><span style="color:${v.type === 'red' ? '#B91C1C' : '#047857'}">${v.classification}</span></td>
                    <td>${v.phenotype}</td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    }
}

function previewReport() {
    prepareReportData();
    const element = document.getElementById('report-template').innerHTML;

    const w = window.open();
    w.document.write(`
        <html>
            <head>
                <title>Vista Previa - Informe GenomPilot</title>
                <link rel="stylesheet" href="styles.css"> <!-- Link same CSS -->
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
                <style>
                    body { background: #525659; padding: 40px; display: flex; justify-content: center; }
                </style>
            </head>
            <body>
                ${element}
            </body>
        </html>
    `);
    w.document.close();
}

function generatePDF(btn) {
    prepareReportData();
    const element = document.getElementById('report-template');

    // Show loading state
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Generando...';

    // Setup html2pdf options
    const opt = {
        margin: 0.5,
        filename: `Informe_${patientsDatabase[currentPatientFile]?.name.replace(/ /g, '_')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    // Strategy: Temporarily display block, generate, then hide.
    element.style.display = 'block';

    html2pdf().set(opt).from(element).save().then(() => {
        element.style.display = 'none';

        btn.innerHTML = '<i class="fa-solid fa-check"></i> ¡Descargado!';
        btn.style.backgroundColor = '#D1FAE5';
        btn.style.color = '#047857';

        setTimeout(() => {
            closeModal('export-modal');
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style = '';
            }, 500);
        }, 1500);
    });
}

/* History Logic */
function loadHistoryItem(filename) {
    currentPatientFile = filename; // Update Context

    // Switch to dashboard
    switchView('dashboard');

    // Reset view to initial state just to show the "reload" effect or go directly to results
    document.getElementById('upload-section').classList.add('hidden');
    document.getElementById('results-section').classList.remove('hidden');

    // Populate with data (Simulated)
    document.querySelector('.toggle-switch input').checked = false; // Reset filter
    renderTable(); // Re-render default data

    // Show a small notification (simulated)
    const btn = document.querySelector('.top-bar .actions button:first-child');
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Carga Completada';
    setTimeout(() => {
        btn.innerHTML = '<i class="fa-regular fa-bell"></i>';
    }, 3000);
}

/* New Analysis Logic */
function startNewAnalysis() {
    // Hide results section
    resultsSection.classList.add('hidden');

    // Reset upload section
    uploadSection.classList.remove('hidden');
    uploadProgress.classList.add('hidden');
    document.querySelector('.upload-zone').classList.remove('hidden');

    // Reset progress bar
    progressBar.style.width = '0%';

    // Reset steps
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
        step.classList.add('waiting');
    });

    // Reset file input
    fileInput.value = '';

    // Reset toggle
    toggleBenign.checked = false;

    // Clear table
    variantsTableBody.innerHTML = '';
}

// Make function globally accessible
window.startNewAnalysis = startNewAnalysis;
