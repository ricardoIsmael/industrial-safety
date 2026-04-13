// Correct answers
const correctAnswers = {
    q1: 'b',  // Dar la alarma y evacuar el área
    q2: 'b',  // Extintor de espuma o polvo químico
    q3: 'd',  // Proteger, Alertar, Socorrer
    q4: 'c',  // 300-600°C
    q5: 'b',  // Equipo de respiración autónomo (ERA)
    q6: 'b',  // PASS: Pull, Aim, Squeeze, Sweep
    q7: 'c',  // ISO 45001
    q8: 'b',  // Un lugar seguro designado previamente
    q9: 'c',  // Clase C
    q10: 'a'  // Una vez al año como mínimo
};

let examStarted = false;
let timerInterval;
let timeRemaining = 5400; // 1.5 hours in seconds

// Check if exam is available
function checkExamAvailability() {
    const moduleProgress = JSON.parse(localStorage.getItem('moduleProgress') || '[]');
    const allModulesCompleted = moduleProgress.slice(0, 5).every(m => m === 'completed');
    
    if (!allModulesCompleted) {
        document.getElementById('examNotAvailable').classList.remove('d-none');
        document.getElementById('examForm').classList.add('d-none');
    }
}

// Start the exam
function startExam() {
    if (examStarted) return;
    
    examStarted = true;
    document.getElementById('startExamBtn').disabled = true;
    document.getElementById('questionsContainer').classList.remove('d-none');
    
    // Start timer
    startTimer();
    
    // Track answered questions
    trackAnsweredQuestions();
    
    // Scroll to first question
    scrollToQuestion(1);
}

// Timer functionality
function startTimer() {
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 300) { // Last 5 minutes
            document.getElementById('timerBox').classList.add('warning');
        }
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            alert('¡El tiempo ha terminado! Tu examen será enviado automáticamente.');
            submitExam();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const hours = Math.floor(timeRemaining / 3600);
    const minutes = Math.floor((timeRemaining % 3600) / 60);
    const seconds = timeRemaining % 60;
    
    const display = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.getElementById('timer').textContent = display;
}

// Track answered questions
function trackAnsweredQuestions() {
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            updateNavigator();
            updateAnsweredCount();
        });
    });
}

// Update navigator items
function updateNavigator() {
    for (let i = 1; i <= 10; i++) {
        const questionName = `q${i}`;
        const selectedAnswer = document.querySelector(`input[name="${questionName}"]:checked`);
        const navigatorItem = document.querySelector(`.navigator-item:nth-child(${i})`);
        
        if (selectedAnswer) {
            navigatorItem.classList.add('answered');
        } else {
            navigatorItem.classList.remove('answered');
        }
    }
}

// Update answered count
function updateAnsweredCount() {
    let count = 0;
    
    for (let i = 1; i <= 10; i++) {
        const questionName = `q${i}`;
        const selectedAnswer = document.querySelector(`input[name="${questionName}"]:checked`);
        
        if (selectedAnswer) {
            count++;
        }
    }
    
    document.getElementById('answeredCount').textContent = count;
}

// Scroll to specific question
function scrollToQuestion(questionNumber) {
    const questionCard = document.querySelector(`.question-card[data-question="${questionNumber}"]`);
    
    if (questionCard) {
        questionCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Update current indicator
        document.querySelectorAll('.navigator-item').forEach(item => {
            item.classList.remove('current');
        });
        
        const currentItem = document.querySelector(`.navigator-item:nth-child(${questionNumber})`);
        if (currentItem) {
            currentItem.classList.add('current');
        }
    }
}

// Submit exam
function submitExam() {
    // Check if all questions are answered
    let allAnswered = true;
    let unanswered = [];
    
    for (let i = 1; i <= 10; i++) {
        const questionName = `q${i}`;
        const selectedAnswer = document.querySelector(`input[name="${questionName}"]:checked`);
        
        if (!selectedAnswer) {
            allAnswered = false;
            unanswered.push(i);
        }
    }
    
    if (!allAnswered) {
        const confirmSubmit = confirm(`Tienes ${unanswered.length} pregunta(s) sin responder: ${unanswered.join(', ')}.\n\n¿Deseas enviar el examen de todas formas?`);
        
        if (!confirmSubmit) {
            return;
        }
    } else {
        const confirmSubmit = confirm('¿Estás seguro de que deseas enviar tu examen? Esta acción no se puede deshacer.');
        
        if (!confirmSubmit) {
            return;
        }
    }
    
    // Stop timer
    clearInterval(timerInterval);
    
    // Calculate score
    let correctCount = 0;
    let results = [];
    
    for (let i = 1; i <= 10; i++) {
        const questionName = `q${i}`;
        const selectedAnswer = document.querySelector(`input[name="${questionName}"]:checked`);
        const userAnswer = selectedAnswer ? selectedAnswer.value : null;
        const isCorrect = userAnswer === correctAnswers[questionName];
        
        if (isCorrect) {
            correctCount++;
        }
        
        results.push({
            question: i,
            userAnswer: userAnswer,
            correctAnswer: correctAnswers[questionName],
            isCorrect: isCorrect
        });
    }
    
    const score = correctCount * 10;
    const passed = score >= 70;
    
    // Display results
    displayResults(score, correctCount, passed, results);
    
    // If passed, update module progress and save certificate
    if (passed) {
        const moduleProgress = JSON.parse(localStorage.getItem('moduleProgress') || '[]');
        moduleProgress[5] = 'completed';
        localStorage.setItem('moduleProgress', JSON.stringify(moduleProgress));
        
        // Save certificate data
        saveCertificate(score);
    }
}

// Display results
function displayResults(score, correctCount, passed, results) {
    document.getElementById('questionsContainer').classList.add('d-none');
    document.getElementById('resultsSection').classList.remove('d-none');
    
    const studentName = localStorage.getItem('studentData') ? JSON.parse(localStorage.getItem('studentData')).fullName : 'Estudiante';
    const currentDate = new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
    
    let resultsHTML = '';
    
    if (passed) {
        resultsHTML = `
            <div class="results-pass">
                <i class="fas fa-trophy fa-5x mb-3"></i>
                <h2 class="mb-3">¡Felicidades! Has Aprobado</h2>
                <div class="score-circle pass">
                    <h2>${score}%</h2>
                </div>
                <h4 class="mb-3">${correctCount}/10 Respuestas Correctas</h4>
                <p class="mb-4">Estudiante: ${studentName}</p>
                <p class="mb-4">Fecha: ${currentDate}</p>
                <div class="d-flex gap-3 justify-content-center">
                    <a href="certificaciones.html" class="btn btn-light btn-lg">
                        <i class="fas fa-certificate me-2"></i>Ver Certificado
                    </a>
                    <a href="dashboard.html" class="btn btn-outline-light btn-lg">
                        <i class="fas fa-home me-2"></i>Ir al Dashboard
                    </a>
                </div>
            </div>
        `;
    } else {
        resultsHTML = `
            <div class="results-fail">
                <i class="fas fa-times-circle fa-5x mb-3"></i>
                <h2 class="mb-3">Examen No Aprobado</h2>
                <div class="score-circle fail">
                    <h2>${score}%</h2>
                </div>
                <h4 class="mb-3">${correctCount}/10 Respuestas Correctas</h4>
                <p class="mb-4">Necesitas 70% para aprobar</p>
                <p class="mb-4">Estudiante: ${studentName}</p>
                <p class="mb-4">Fecha: ${currentDate}</p>
                <div class="d-flex gap-3 justify-content-center">
                    <button class="btn btn-light btn-lg" onclick="retakeExam()">
                        <i class="fas fa-redo me-2"></i>Intentar de Nuevo
                    </button>
                    <a href="curso.html" class="btn btn-outline-light btn-lg">
                        <i class="fas fa-book me-2"></i>Repasar Módulos
                    </a>
                </div>
            </div>
        `;
    }
    
    // Add detailed results
    resultsHTML += `
        <div class="mt-5 text-start">
            <h4 class="mb-3">Detalle de Respuestas</h4>
            <div class="row g-3">
    `;
    
    results.forEach(result => {
        const icon = result.isCorrect ? 'fa-check-circle text-success' : 'fa-times-circle text-danger';
        const correctLetter = result.correctAnswer.toUpperCase();
        
        resultsHTML += `
            <div class="col-md-6">
                <div class="card">
                    <div class="card-body">
                        <div class="d-flex align-items-center">
                            <i class="fas ${icon} fa-2x me-3"></i>
                            <div>
                                <h6 class="mb-1">Pregunta ${result.question}</h6>
                                <p class="text-muted small mb-0">
                                    ${result.isCorrect ? 'Correcta' : `Respuesta correcta: ${correctLetter}`}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    resultsHTML += `
            </div>
        </div>
    `;
    
    document.getElementById('resultsContent').innerHTML = resultsHTML;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Retake exam
function retakeExam() {
    // Reset all radio buttons
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
    
    // Reset timer
    timeRemaining = 5400;
    examStarted = false;
    
    // Hide results, show exam
    document.getElementById('resultsSection').classList.add('d-none');
    document.getElementById('questionsContainer').classList.add('d-none');
    document.getElementById('startExamBtn').disabled = false;
    
    // Reset navigator
    document.querySelectorAll('.navigator-item').forEach(item => {
        item.classList.remove('answered', 'current');
    });
    
    // Reset answered count
    document.getElementById('answeredCount').textContent = '0';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Save certificate data
function saveCertificate(score) {
    const studentData = JSON.parse(localStorage.getItem('studentData') || '{}');
    const certificates = JSON.parse(localStorage.getItem('certificates') || '[]');
    
    const newCertificate = {
        id: 'CERT-2026-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
        course: 'Prevención y Combate de Incendios',
        score: score,
        date: new Date().toLocaleDateString('es-ES'),
        studentName: studentData.fullName || 'Estudiante',
        hours: 16
    };
    
    certificates.push(newCertificate);
    localStorage.setItem('certificates', JSON.stringify(certificates));
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    checkExamAvailability();
    updateAnsweredCount();
});
