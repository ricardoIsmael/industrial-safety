// Module data
const modules = [
    {
        id: 0,
        title: "Módulo 1: Introducción a la Prevención de Incendios",
        duration: "2 horas",
        description: "En este módulo aprenderás los conceptos básicos sobre la prevención de incendios en el entorno industrial, incluyendo la teoría del fuego, clases de fuego y métodos de extinción.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "fa-play-circle"
    },
    {
        id: 1,
        title: "Módulo 2: Tipos de Fuegos y Extintores",
        duration: "3 horas",
        description: "Conoce los diferentes tipos de fuegos (Clase A, B, C, D, K) y aprende a seleccionar y utilizar el extintor adecuado para cada situación.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "fa-fire"
    },
    {
        id: 2,
        title: "Módulo 3: Uso de Equipos de Protección",
        duration: "2.5 horas",
        description: "Aprende a utilizar correctamente los equipos de protección personal (EPP) y los sistemas de protección contra incendios.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "fa-hard-hat"
    },
    {
        id: 3,
        title: "Módulo 4: Evacuación y Emergencias",
        duration: "2 horas",
        description: "Protocolos de evacuación, rutas de escape, puntos de reunión y procedimientos de emergencia en caso de incendio.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "fa-running"
    },
    {
        id: 4,
        title: "Módulo 5: Prácticas de Combate de Incendios",
        duration: "4 horas",
        description: "Técnicas prácticas para combatir incendios, uso de mangueras, coordinación con equipos de emergencia y casos de estudio.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "fa-fire-extinguisher"
    }
];

let currentModule = 0;
let moduleProgress = JSON.parse(localStorage.getItem('moduleProgress') || '["in-progress", "locked", "locked", "locked", "locked", "locked"]');

// Select and display a module
function selectModule(moduleIndex) {
    // Check if module is unlocked
    if (moduleIndex > 0 && moduleProgress[moduleIndex - 1] !== 'completed') {
        alert('Debes completar el módulo anterior para acceder a este contenido.');
        return;
    }
    
    currentModule = moduleIndex;
    const module = modules[moduleIndex];
    
    // Update UI
    document.getElementById('moduleTitle').textContent = module.title;
    document.getElementById('moduleDuration').innerHTML = `<i class="fas fa-clock me-2"></i>Duración: ${module.duration}`;
    document.getElementById('moduleDescription').textContent = module.description;
    document.getElementById('videoTitle').textContent = module.title;
    
    // Update video
    const video = document.getElementById('courseVideo');
    const placeholder = document.getElementById('videoPlaceholder');
    
    placeholder.classList.add('d-none');
    video.classList.remove('d-none');
    video.src = module.videoUrl;
    video.play();
    
    // Update sidebar active state
    document.querySelectorAll('.module-sidebar-item').forEach((item, index) => {
        item.classList.remove('active');
        if (index === moduleIndex) {
            item.classList.add('active');
        }
    });
    
    // Update navigation buttons
    document.getElementById('prevModule').disabled = moduleIndex === 0;
    document.getElementById('nextModule').disabled = moduleIndex === modules.length - 1;
    
    // Mark module as in-progress if locked
    if (moduleProgress[moduleIndex] === 'locked') {
        moduleProgress[moduleIndex] = 'in-progress';
        localStorage.setItem('moduleProgress', JSON.stringify(moduleProgress));
    }
    
    // Update sidebar status icons
    updateSidebarIcons();
}

function updateSidebarIcons() {
    document.querySelectorAll('.module-sidebar-item').forEach((item, index) => {
        const statusIcon = item.querySelector('.module-sidebar-status i');
        const number = item.querySelector('.module-sidebar-number');
        
        if (moduleProgress[index] === 'completed') {
            statusIcon.className = 'fas fa-check-circle text-success';
            number.className = 'module-sidebar-number bg-success text-white';
        } else if (moduleProgress[index] === 'in-progress') {
            statusIcon.className = 'fas fa-play-circle text-primary';
            number.className = 'module-sidebar-number bg-primary text-white';
        } else if (index === 0 || (index > 0 && moduleProgress[index - 1] === 'completed')) {
            statusIcon.className = 'fas fa-unlock text-info';
            number.className = 'module-sidebar-number bg-info text-white';
            item.classList.remove('locked');
        } else {
            statusIcon.className = 'fas fa-lock text-muted';
            number.className = 'module-sidebar-number bg-secondary text-white';
            item.classList.add('locked');
        }
    });
}

// Mark module as completed
function completeModule() {
    moduleProgress[currentModule] = 'completed';
    localStorage.setItem('moduleProgress', JSON.stringify(moduleProgress));
    
    // Unlock next module
    if (currentModule + 1 < moduleProgress.length && moduleProgress[currentModule + 1] === 'locked') {
        moduleProgress[currentModule + 1] = 'in-progress';
        localStorage.setItem('moduleProgress', JSON.stringify(moduleProgress));
    }
    
    // Update UI
    updateSidebarIcons();
    
    // Show success message
    alert(`¡Módulo ${currentModule + 1} completado exitosamente!`);
    
    // Update dashboard progress
    if (window.opener) {
        window.opener.location.reload();
    }
}

// Navigate to next module
function nextModule() {
    if (currentModule < modules.length - 1) {
        selectModule(currentModule + 1);
    }
}

// Navigate to previous module
function prevModule() {
    if (currentModule > 0) {
        selectModule(currentModule - 1);
    }
}

// Event listeners
document.getElementById('prevModule')?.addEventListener('click', prevModule);

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    updateSidebarIcons();
    
    // Load first available module
    const firstUnlocked = moduleProgress.findIndex(m => m !== 'locked');
    if (firstUnlocked !== -1) {
        selectModule(firstUnlocked);
    }
});
