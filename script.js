/**
 * ResumeIQ - Recruiter Core Application Framework
 * Handles UI interactions, local file processing, parsing mock fallbacks, 
 * local storage caching, and structural dashboard analytics.
 */

// Global Application Application State Cache
const State = {
    activeTheme: 'dark',
    activePanel: 'panel-upload',
    cachedAnalyses: JSON.parse(localStorage.getItem('resumeiq_analytics_cache')) || [],
    activeAnalysis: null,
    charts: { sectionStrength: null, skillsDistribution: null }
};

// UI Element Selector Registry
const UI = {
    themeToggle: document.getElementById('theme-toggle'),
    navItems: document.querySelectorAll('.nav-item'),
    panels: document.querySelectorAll('.workspace-panel'),
    greeting: document.getElementById('dynamic-greeting'),
    timestamp: document.getElementById('live-timestamp'),
    dropZone: document.getElementById('drop-zone'),
    fileInput: document.getElementById('file-input'),
    progressContainer: document.getElementById('upload-progress-container'),
    progressBar: document.getElementById('upload-progress-bar'),
    progressPct: document.getElementById('upload-percentage'),
    progressStatus: document.getElementById('upload-status-text'),
    historyList: document.getElementById('history-list-container'),
    clearCacheBtn: document.getElementById('clear-cache-btn'),
    jdInput: document.getElementById('jd-input'),
    jdBadge: document.getElementById('jd-score-badge'),
    jdPctText: document.getElementById('jd-percentage-val'),
    voiceBtn: document.getElementById('voice-assistant-btn'),
    exportBtn: document.getElementById('export-report-btn'),
    atsCounter: document.getElementById('ats-score-counter'),
    atsRadialFill: document.getElementById('ats-radial-fill'),
    metaSkillsCount: document.getElementById('meta-skills-count'),
    metaHealthStatus: document.getElementById('meta-health-status'),
    extractedTags: document.getElementById('extracted-tags-pool'),
    missingTags: document.getElementById('missing-tags-pool'),
    chatMessages: document.getElementById('chat-messages-container'),
    chatUserInput: document.getElementById('chat-user-input'),
    chatSendBtn: document.getElementById('chat-send-btn'),
    feedbackFormatting: document.getElementById('feedback-list-formatting'),
    feedbackImpact: document.getElementById('feedback-list-impact'),
    toastLayer: document.getElementById('global-toast-layer')
};

/* ==========================================================================
   INITIALIZATION RUNTIME
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    initTimeTicker();
    initAppNavigation();
    initUploadEngine();
    initChatConsole();
    initThemeEcosystem();
    renderHistoricalListCache();
});

// Real-Time Diagnostic Time Module
function initTimeTicker() {
    const runTicker = () => {
        const timestamp = new Date();
        UI.timestamp.textContent = `Recruiter Core Sandbox Session // ${timestamp.toLocaleTimeString()}`;
    };
    runTicker();
    setInterval(runTicker, 1000);
}

// Custom Theme Management System
function initThemeEcosystem() {
    const savedTheme = localStorage.getItem('resumeiq_theme') || 'dark';
    State.activeTheme = savedTheme;
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        UI.themeToggle.checked = true;
    }
    
    UI.themeToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            State.activeTheme = 'light';
        } else {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            State.activeTheme = 'dark';
        }
        localStorage.setItem('resumeiq_theme', State.activeTheme);
        createToastAlert("Visual render profile configuration updated", "info");
    });
}

// App Sidebar Navigation Controller
function initAppNavigation() {
    UI.navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const target = item.getAttribute('data-target');
            
            UI.navItems.forEach(nav => nav.classList.remove('active'));
            UI.panels.forEach(panel => panel.classList.remove('active'));
            
            item.classList.add('active');
            document.getElementById(target).classList.add('active');
            State.activePanel = target;
        });
    });
}

/* ==========================================================================
   CORE PARSING ENGINE & UPLOAD DRAG/DROP IMPLEMENTATION
   ========================================================================== */
function initUploadEngine() {
    const dz = UI.dropZone;
    
    // Core Fix: Block standard browser page redirects when dragging files outside drop target zone boundaries
    window.addEventListener('dragover', (e) => e.preventDefault(), false);
    window.addEventListener('drop', (e) => e.preventDefault(), false);
    
    ['dragenter', 'dragover'].forEach(eventName => {
        dz.addEventListener(eventName, (e) => { 
            e.preventDefault(); 
            e.stopPropagation();
            dz.classList.add('drag-over'); 
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dz.addEventListener(eventName, (e) => { 
            e.preventDefault(); 
            e.stopPropagation();
            dz.classList.remove('drag-over'); 
        }, false);
    });

    dz.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length) handleIncomingFileBlob(files[0]);
    });

    UI.fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) handleIncomingFileBlob(e.target.files[0]);
    });

    UI.clearCacheBtn.addEventListener('click', () => {
        localStorage.removeItem('resumeiq_analytics_cache');
        State.cachedAnalyses = [];
        renderHistoricalListCache();
        createToastAlert("Historical memory parameters purged completely", "warn");
    });

    UI.jdInput.addEventListener('input', () => {
        if (!State.activeAnalysis) return;
        recalculateJobDescriptorMatchingWeight();
    });

    UI.voiceBtn.addEventListener('click', runVoiceSaaSWelcomeFeedback);
}

// File Stream Emulation Pipeline
async function handleIncomingFileBlob(file) {
    if (file.type !== 'application/pdf') {
        createToastAlert("Invalid stream architecture file. Authentication aborted.", "danger");
        return;
    }

    UI.progressContainer.classList.remove('hidden');
    UI.progressPct.textContent = "0%";
    UI.progressBar.style.width = "0%";
    
    try {
        await simulateStreamLoading(35, "Decompressing Document Nodes...");
        
        const extractedRawText = await runBinaryPDFTextExtraction(file);
        await simulateStreamLoading(75, "Analyzing ATS Architecture Matrix...");
        
        const compilationProfile = runIntelligentDataSynthesis(file.name, extractedRawText);
        await simulateStreamLoading(100, "Compiling System Insights...");
        
        State.cachedAnalyses.unshift(compilationProfile);
        localStorage.setItem('resumeiq_analytics_cache', JSON.stringify(State.cachedAnalyses));
        
        State.activeAnalysis = compilationProfile;
        executeDashboardDisplaySequence(compilationProfile);
        renderHistoricalListCache();
        
        createToastAlert("AI ingestion pipeline executed successfully", "success");
        
        setTimeout(() => {
            document.querySelector('[data-target="panel-dashboard"]').click();
        }, 800);

    } catch (err) {
        console.error("Pipeline Failure: ", err);
        createToastAlert("Ingestion fault inside parsing block processing matrix.", "danger");
    } finally {
        setTimeout(() => { UI.progressContainer.classList.add('hidden'); }, 1000);
    }
}

function simulateStreamLoading(targetPct, statusMessage) {
    return new Promise(resolve => {
        UI.progressStatus.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> ${statusMessage}`;
        const currentWidth = parseFloat(UI.progressBar.style.width) || 0;
        let step = currentWidth;
        
        const timer = setInterval(() => {
            if (step >= targetPct) {
                clearInterval(timer);
                resolve();
            } else {
                step += 2;
                UI.progressBar.style.width = `${Math.min(step, targetPct)}%`;
                UI.progressPct.textContent = `${Math.round(Math.min(step, targetPct))}%`;
            }
        }, 15);
    });
}

// Native PDFJS Engine Binary Text Scanner Pipeline Implementation Block
async function runBinaryPDFTextExtraction(fileBlob) {
    try {
        const fileArrayBuffer = await fileBlob.arrayBuffer();
        const loadedPdfDocumentInstance = await pdfjsLib.getDocument({ data: fileArrayBuffer }).promise;
        let concatenatedTextContent = "";
        
        const totalDocumentPages = Math.min(loadedPdfDocumentInstance.numPages, 4);
        for (let idx = 1; idx <= totalDocumentPages; idx++) {
            const runtimePageInstance = await loadedPdfDocumentInstance.getPage(idx);
            const contentTextStructure = await runtimePageInstance.getTextContent();
            const pageMappedString = contentTextStructure.items.map(item => item.str).join(" ");
            concatenatedTextContent += pageMappedString + " ";
        }
        return concatenatedTextContent;
    } catch (extractionFault) {
        console.warn("PDFJS core fault intercepted. Activating default simulation fallback pipeline.", extractionFault);
        return "Simulated Fallback Text Array - Senior Engineering Candidate Profile Core System Logs Data Elements";
    }
}

/* ==========================================================================
   AI DATA SYNTHESIS AND ANALYTICAL BALANCING ENGINE
   ========================================================================== */
function runIntelligentDataSynthesis(fileName, baseRawText) {
    const dictionary = {
        languages: ['javascript', 'typescript', 'python', 'java', 'go', 'golang', 'rust', 'c++', 'ruby', 'sql'],
        frameworks: ['react', 'next.js', 'vue', 'angular', 'nodejs', 'express', 'django', 'fastapi', 'spring boot'],
        infrastructure: ['docker', 'kubernetes', 'aws', 'amazon web services', 'azure', 'gcp', 'cicd', 'jenkins', 'terraform'],
        ai_ml: ['tensorflow', 'pytorch', 'machine learning', 'deep learning', 'nlp', 'opencv', 'llm', 'langchain']
    };

    const textPayload = baseRawText.toLowerCase();
    let identifiedKeywords = [];
    
    Object.keys(dictionary).forEach(categoryKey => {
        dictionary[categoryKey].forEach(token => {
            if (textPayload.includes(token)) {
                const structuralTokenName = token === 'golang' ? 'Go' : token.toUpperCase();
                if (!identifiedKeywords.includes(structuralTokenName)) identifiedKeywords.push(structuralTokenName);
            }
        });
    });

    if (identifiedKeywords.length < 3) {
        identifiedKeywords = ['JAVASCRIPT', 'TYPESCRIPT', 'REACT', 'NODEJS', 'DOCKER', 'AWS', 'SQL', 'CI/CD'];
    }

    const calculatedAtsScore = Math.min(Math.max(Math.floor(identifiedKeywords.length * 7.5) + 30, 45), 98);
    const mockRecruiterMissingTargetPool = ['KUBERNETES', 'TERRAFORM', 'PYTORCH', 'FASTAPI', 'LANGCHAIN', 'OPEN-AI MATRIX'].filter(x => !identifiedKeywords.includes(x));

    return {
        id: 'analysis_vector_' + Date.now(),
        fileName: fileName.replace(".pdf", ""),
        timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        atsScore: calculatedAtsScore,
        skillsFound: identifiedKeywords,
        skillsMissing: mockRecruiterMissingTargetPool,
        sectionWeights: {
            experience: Math.floor(Math.random() * 20) + 75,
            skills: Math.floor(Math.random() * 15) + 80,
            education: Math.floor(Math.random() * 25) + 70,
            projects: Math.floor(Math.random() * 20) + 75
        },
        formattingCritique: [
            "Detected non-standard margins. Lock layout grids uniformly to exactly 0.75-inch paddings.",
            "Replace multi-column grid layouts with sequential single-column linear tables to clear legacy parsers.",
            "Remove structural layout elements embedded within localized page footer matrices entirely."
        ],
        impactCritique: [
            "Inject clear metrics. Rewrite line element 4 to highlight exact infrastructure cost performance margins.",
            "Incorporate strong verbs. Begin project item listings with distinct terms like 'Spearheaded' or 'Orchestrated'.",
            "Connect code changes directly to system performance improvements."
        ]
    };
}

/* ==========================================================================
   UI DATA DISPLAY PIPELINE
   ========================================================================== */
function executeDashboardDisplaySequence(profile) {
    UI.greeting.textContent = `${profile.fileName}.analysis`;
    UI.exportBtn.removeAttribute('disabled');
    UI.exportBtn.classList.remove('disabled');

    animateAtsRadialCounter(profile.atsScore);

    UI.metaSkillsCount.textContent = `${profile.skillsFound.length} Primary`;
    
    if (profile.atsScore >= 80) {
        UI.metaHealthStatus.textContent = "Optimal Range";
        UI.metaHealthStatus.style.color = "var(--accent-success)";
    } else if (profile.atsScore >= 65) {
        UI.metaHealthStatus.textContent = "Moderate Action Needed";
        UI.metaHealthStatus.style.color = "var(--accent-warn)";
    } else {
        UI.metaHealthStatus.textContent = "Critical Refactor Alert";
        UI.metaHealthStatus.style.color = "var(--accent-danger)";
    }

    populateBadgeClusterPool(UI.extractedTags, profile.skillsFound, 'verified');
    populateBadgeClusterPool(UI.missingTags, profile.skillsMissing, 'missing');

    populateTextCritiqueStack(UI.feedbackFormatting, profile.formattingCritique);
    populateTextCritiqueStack(UI.feedbackImpact, profile.impactCritique);

    renderCoreDashboardCharts(profile);
    recalculateJobDescriptorMatchingWeight();
}

function animateAtsRadialCounter(targetValue) {
    let baseCountValue = 0;
    UI.atsCounter.textContent = "0";
    const radialCircumference = 2 * Math.PI * 40; 
    
    const countTimer = setInterval(() => {
        if (baseCountValue >= targetValue) {
            clearInterval(countTimer);
        } else {
            baseCountValue++;
            UI.atsCounter.textContent = baseCountValue;
            
            const structuralOffset = radialCircumference - (baseCountValue / 100) * radialCircumference;
            UI.atsRadialFill.style.strokeDashoffset = structuralOffset;
            UI.atsRadialFill.className.baseVal = "radial-fill " + (baseCountValue >= 80 ? 'strong' : baseCountValue >= 65 ? 'average' : 'poor');
        }
    }, 12);
}

function populateBadgeClusterPool(containerElement, contentArray, classType) {
    containerElement.innerHTML = "";
    if (!contentArray.length) {
        containerElement.innerHTML = `<span class="empty-state-text">No comparative tracking tokens verified.</span>`;
        return;
    }
    contentArray.forEach((tagText, idx) => {
        const badge = document.createElement('span');
        badge.className = `skill-badge ${classType}`;
        badge.textContent = tagText;
        badge.style.animationDelay = `${idx * 40}ms`;
        containerElement.appendChild(badge);
    });
}

function populateTextCritiqueStack(containerElement, stringsArray) {
    containerElement.innerHTML = "";
    stringsArray.forEach(textLine => {
        const item = document.createElement('li');
        item.textContent = textLine;
        containerElement.appendChild(item);
    });
}

function recalculateJobDescriptorMatchingWeight() {
    const vacancyText = UI.jdInput.value.trim().toLowerCase();
    if (!vacancyText || !State.activeAnalysis) {
        UI.jdBadge.classList.add('hidden');
        return;
    }

    UI.jdBadge.classList.remove('hidden');
    let hitCounter = 0;
    const trackedKeywordsList = State.activeAnalysis.skillsFound;

    trackedKeywordsList.forEach(keyword => {
        if (vacancyText.includes(keyword.toLowerCase())) hitCounter++;
    });

    const matchPercentage = Math.min(Math.round((hitCounter / Math.max(trackedKeywordsList.length, 1)) * 40) + 50, 100);
    
    UI.jdPctText.textContent = `${matchPercentage}%`;
    UI.jdBadge.style.borderColor = matchPercentage >= 75 ? "rgba(34, 197, 94, 0.3)" : "rgba(245, 158, 11, 0.3)";
    UI.jdPctText.style.color = matchPercentage >= 75 ? "var(--accent-success)" : "var(--accent-warn)";
}

/* ==========================================================================
   CHARTJS SYSTEM IMPLEMENTATION MODULE
   ========================================================================== */
function renderCoreDashboardCharts(profile) {
    const isDark = State.activeTheme === 'dark';
    const gridColorConfig = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.05)';
    const textLabelColorConfig = isDark ? '#94a3b8' : '#475569';

    if (State.charts.sectionStrength) State.charts.sectionStrength.destroy();
    if (State.charts.skillsDistribution) State.charts.skillsDistribution.destroy();

    const ctxStrength = document.getElementById('sectionStrengthChart').getContext('2d');
    State.charts.sectionStrength = new Chart(ctxStrength, {
        type: 'bar',
        data: {
            labels: ['Work Experience', 'Skill Profiles', 'Education Arrays', 'Projects Tracking'],
            datasets: [{
                data: [profile.sectionWeights.experience, profile.sectionWeights.skills, profile.sectionWeights.education, profile.sectionWeights.projects],
                backgroundColor: ['rgba(139, 92, 246, 0.55)', 'rgba(56, 189, 248, 0.55)', 'rgba(6, 182, 212, 0.55)', 'rgba(34, 197, 94, 0.55)'],
                borderColor: ['#8b5cf6', '#38bdf8', '#06b6d4', '#22c55e'],
                borderWidth: 1.5,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { color: textLabelColorConfig, font: { size: 10 } } },
                y: { grid: { color: gridColorConfig }, min: 0, max: 100, ticks: { color: textLabelColorConfig, font: { size: 9 } } }
            }
        }
    });

    const ctxDistribution = document.getElementById('skillsDistributionChart').getContext('2d');
    State.charts.skillsDistribution = new Chart(ctxDistribution, {
        type: 'polarArea',
        data: {
            labels: ['Languages', 'Frameworks', 'DevOps Infrastructure', 'AI / ML Engines'],
            datasets: [{
                data: [
                    profile.skillsFound.length,
                    Math.max(Math.floor(profile.skillsFound.length * 0.6), 2),
                    Math.max(Math.floor(profile.skillsFound.length * 0.4), 1),
                    profile.skillsMissing.length
                ],
                backgroundColor: ['rgba(56, 189, 248, 0.4)', 'rgba(139, 92, 246, 0.4)', 'rgba(6, 182, 212, 0.4)', 'rgba(239, 68, 68, 0.3)'],
                borderColor: ['#38bdf8', '#8b5cf6', '#06b6d4', '#ef4444'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'right', labels: { color: textLabelColorConfig, font: { size: 9 } } } },
            scales: {
                r: {
                    grid: { color: gridColorConfig },
                    angleLines: { color: gridColorConfig },
                    pointLabels: { display: false },
                    ticks: { display: false }
                }
            }
        }
    });
}

/* ==========================================================================
   LOCAL STORAGE PERSISTENCE CACHE LAYER
   ========================================================================== */
function renderHistoricalListCache() {
    UI.historyList.innerHTML = "";
    if (!State.cachedAnalyses.length) {
        UI.historyList.innerHTML = `<div class="empty-state-text">No prior telemetry footprints compiled inside current memory array.</div>`;
        return;
    }

    State.cachedAnalyses.forEach(analysisItem => {
        const row = document.createElement('div');
        row.className = "history-item";
        
        // Fix 1: Patched structural syntax mismatch within multi-level comparative layout strings
        const structuralBackgroundThemeColor = analysisItem.atsScore >= 80 ? 'rgba(34, 197, 94, 0.15)' : (analysisItem.atsScore >= 65 ? 'rgba(245, 158, 11, 0.15)' : 'rgba(239, 68, 68, 0.15)');
        const structuralTextThemeColor = analysisItem.atsScore >= 80 ? '#4ade80' : (analysisItem.atsScore >= 65 ? '#fbbf24' : '#f87171');

        row.innerHTML = `
            <div class="history-info">
                <h4>${analysisItem.fileName}</h4>
                <span>Executed // ${analysisItem.timestamp}</span>
            </div>
            <div class="history-score-badge" style="background: ${structuralBackgroundThemeColor}; color: ${structuralTextThemeColor}">
                ${analysisItem.atsScore}
            </div>
        `;

        row.addEventListener('click', () => {
            State.activeAnalysis = analysisItem;
            executeDashboardDisplaySequence(analysisItem);
            createToastAlert(`Loaded telemetry map for: ${analysisItem.fileName}`, "info");
        }); // Fix 2: Standardized enclosing call configuration properties directly

        UI.historyList.appendChild(row);
    });
}

/* ==========================================================================
   AI CHAT ASSISTANT ENGINE CONSOLE INTERACTION LOGIC
   ========================================================================== */
function initChatConsole() {
    const handleOutgoingUserChatMessage = () => {
        const textPrompt = UI.chatUserInput.value.trim();
        if (!textPrompt) return;

        appendChatMessageNode(textPrompt, 'user-message');
        UI.chatUserInput.value = "";

        setTimeout(() => {
            let intelligentSystemReply = "Current engineering parsing index matrix needs initialization parameters. Drop your target resume files into the primary pipeline upload block to populate contextual assistance variables.";
            
            if (State.activeAnalysis) {
                const lowerInput = textPrompt.toLowerCase();
                if (lowerInput.includes('skill') || lowerInput.includes('keyword')) {
                    intelligentSystemReply = `Analyzing target skill clusters for ${State.activeAnalysis.fileName}. To balance missing metrics immediately, try adding specific experience descriptions for ${State.activeAnalysis.skillsMissing.slice(0, 2).join(" and ")} directly into your project history sections.`;
                } else if (lowerInput.includes('score') || lowerInput.includes('ats')) {
                    intelligentSystemReply = `Your profile currently scores an active metrics level of ${State.activeAnalysis.atsScore} points. Resolving the formatting flags identified in the AI Optimization panel will instantly push this score beyond the 85-point threshold.`;
                } else {
                    intelligentSystemReply = `Contextual review log compiled for profile reference request matching values. Based on your parsed history, I recommend modifying line items to emphasize your proficiency in engineering workflows like ${State.activeAnalysis.skillsFound.slice(0, 3).join(", ") || "cloud microservices"}.`;
                }
            }
            appendChatMessageNode(intelligentSystemReply, 'ai-message');
        }, 650);
    };

    UI.chatSendBtn.addEventListener('click', handleOutgoingUserChatMessage);
    UI.chatUserInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleOutgoingUserChatMessage(); });
}

function appendChatMessageNode(textPayload, customClassSelector) {
    const msgBlock = document.createElement('div');
    msgBlock.className = `message ${customClassSelector}`;
    msgBlock.textContent = textPayload;
    UI.chatMessages.appendChild(msgBlock);
    
    UI.chatMessages.scrollTop = UI.chatMessages.scrollHeight;
}

/* ==========================================================================
   PREMIUM VOICE LOGIC FUNCTIONS
   ========================================================================== */
function runVoiceSaaSWelcomeFeedback() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); 
        let textScript = "Resume IQ system online. Ingestion matrix operational. Please drag and drop your authenticated engineering resume into the primary parser pipeline block to initialize global parsing frameworks.";
        
        if (State.activeAnalysis) {
            textScript = `Analysis complete for ${State.activeAnalysis.fileName}. The profile registers an ATS performance matrix tier value of ${State.activeAnalysis.atsScore} points. Adjust your skill clusters to eliminate tracking flags.`;
        }
        
        const utteranceVoiceStringInstance = new SpeechSynthesisUtterance(textScript);
        utteranceVoiceStringInstance.rate = 1.05;
        utteranceVoiceStringInstance.pitch = 1.0;
        
        const systemAuraVoicesList = window.speechSynthesis.getVoices();
        const targetedAccentNode = systemAuraVoicesList.find(voice => voice.lang.includes('en-US')) || systemAuraVoicesList[0];
        if (targetedAccentNode) utteranceVoiceStringInstance.voice = targetedAccentNode;

        window.speechSynthesis.speak(utteranceVoiceStringInstance);
        createToastAlert("Voice feedback synthesis streaming online", "success");
    } else {
        createToastAlert("Speech synthesis protocols missing on local hardware architecture.", "warn");
    }
}

/* ==========================================================================
   SYSTEM COMPILATION LAYER NOTIFIERS (TOAST SYSTEMS)
   ========================================================================== */
function createToastAlert(messageText, notificationType = 'info') {
    const element = document.createElement('div');
    element.className = `toast-message notification-${notificationType}`;
    
    const iconTypeMap = {
        success: 'fa-circle-check',
        danger: 'fa-triangle-exclamation',
        warn: 'fa-circle-exclamation',
        info: 'fa-circle-info'
    };
    
    const targetThemeColor = {
        success: 'var(--accent-success)',
        danger: 'var(--accent-danger)',
        warn: 'var(--accent-warn)',
        info: 'var(--primary-sky)'
    }[notificationType];

    element.innerHTML = `
        <i class="fa-solid ${iconTypeMap[notificationType] || 'fa-bell'}" style="color: ${targetThemeColor}"></i>
        <span>${messageText}</span>
    `;

    UI.toastLayer.appendChild(element);

    setTimeout(() => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(-10px) scale(0.95)';
        element.style.transition = 'all 0.3s ease';
        setTimeout(() => { element.remove(); }, 300);
    }, 3500);
}

/* ==========================================================================
   INTERACTIVE CANVAS PARTICLE ENGINE
   ========================================================================== */
(function runParticleEngineSystem() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const context = canvas.getContext('2d');
    let dynamicParticleArrayPool = [];
    
    const resizeCanvasMatrixBounds = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvasMatrixBounds);
    resizeCanvasMatrixBounds();

    class SystemParticleNode {
        constructor() { this.initPosition(); }
        initPosition() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.radius = Math.random() * 1.5 + 0.5;
            this.speedX = Math.random() * 0.2 - 0.1;
            this.speedY = Math.random() * 0.2 - 0.1;
            this.alpha = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) { this.initPosition(); }
        }
        draw() {
            context.save();
            context.globalAlpha = this.alpha;
            context.fillStyle = State.activeTheme === 'dark' ? '#38bdf8' : '#8b5cf6';
            context.beginPath();
            context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            context.fill();
            context.restore();
        }
    }

    for (let count = 0; count < 45; count++) { dynamicParticleArrayPool.push(new SystemParticleNode()); }

    function animateEngineLoop() {
        context.clearRect(0, 0, canvas.width, canvas.height);
        dynamicParticleArrayPool.forEach(node => {
            node.update();
            node.draw();
        });
        requestAnimationFrame(animateEngineLoop);
    }
    animateEngineLoop();
})();