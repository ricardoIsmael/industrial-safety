// Load student data from localStorage (set during registration)
function loadStudentData() {
    const studentData = JSON.parse(localStorage.getItem('studentData') || '{}');
    
    if (studentData.fullName) {
        document.getElementById('studentName').textContent = studentData.fullName;
        const names = studentData.fullName.split(' ');
        document.getElementById('firstName').textContent = names[0];
    }
    
    if (studentData.email) {
        console.log('Student email:', studentData.email);
    }
    
    // Set purchase date
    const purchaseDate = localStorage.getItem('purchaseDate') || new Date().toLocaleDateString('es-ES');
    document.getElementById('purchaseDate').textContent = purchaseDate;
    
    // Set receipt code
    const receiptCode = localStorage.getItem('registrationCode') || 'REG-2026-' + Math.random().toString(36).substr(2, 5).toUpperCase();
    document.getElementById('receiptCode').textContent = receiptCode;
    
    // Set current date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('es-ES', options);
}

// Toggle sidebar on mobile
document.getElementById('toggleSidebar')?.addEventListener('click', function() {
    document.getElementById('sidebar').classList.toggle('active');
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', function(e) {
    const sidebar = document.getElementById('sidebar');
    const toggle = document.getElementById('toggleSidebar');
    
    if (window.innerWidth < 768 && 
        !sidebar.contains(e.target) && 
        !toggle.contains(e.target)) {
        sidebar.classList.remove('active');
    }
});

// Update module status based on progress
function updateModuleStatus() {
    const modules = JSON.parse(localStorage.getItem('moduleProgress') || '[]');
    const moduleItems = document.querySelectorAll('.module-item');
    
    moduleItems.forEach((item, index) => {
        const statusBadge = item.querySelector('.module-status .badge');
        const moduleNumber = item.querySelector('.module-number');
        
        if (modules[index] === 'completed') {
            statusBadge.className = 'badge bg-success';
            statusBadge.textContent = '✓ Completado';
            moduleNumber.className = 'module-number bg-success text-white';
        } else if (modules[index] === 'in-progress') {
            statusBadge.className = 'badge bg-warning';
            statusBadge.textContent = 'En Progreso';
            moduleNumber.className = 'module-number bg-primary text-white';
        } else if (index === 0 || (index > 0 && modules[index - 1] === 'completed')) {
            statusBadge.className = 'badge bg-primary';
            statusBadge.textContent = 'Disponible';
        }
    });
    
    // Update overall progress
    updateCourseProgress();
}

function updateCourseProgress() {
    const modules = JSON.parse(localStorage.getItem('moduleProgress') || '[]');
    const completedCount = modules.filter(m => m === 'completed').length;
    const totalModules = 6;
    const progress = Math.round((completedCount / totalModules) * 100);
    
    const progressBar = document.getElementById('courseProgress');
    if (progressBar) {
        progressBar.style.width = progress + '%';
        progressBar.textContent = progress + '%';
        progressBar.setAttribute('aria-valuenow', progress);
    }
    
    // Update stat card
    const completedCard = document.querySelectorAll('.stat-card')[1];
    if (completedCard) {
        completedCard.querySelector('h3').textContent = completedCount;
    }
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadStudentData();
    updateModuleStatus();
    
    // Check if exam is available
    const modules = JSON.parse(localStorage.getItem('moduleProgress') || '[]');
    if (modules.length >= 5) {
        const examItem = document.querySelectorAll('.module-item')[5];
        if (examItem) {
            const statusBadge = examItem.querySelector('.badge');
            statusBadge.className = 'badge bg-info';
            statusBadge.textContent = 'Disponible';
        }
    }
});

// Save initial module progress if not exists
if (!localStorage.getItem('moduleProgress')) {
    localStorage.setItem('moduleProgress', JSON.stringify(['in-progress', 'locked', 'locked', 'locked', 'locked', 'locked']));
}
