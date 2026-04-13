// Load and display certificates
function loadCertificates() {
    const certificates = JSON.parse(localStorage.getItem('certificates') || '[]');
    const noCertificates = document.getElementById('noCertificates');
    const certificatesContainer = document.getElementById('certificatesContainer');
    const certificatesList = document.getElementById('certificatesList');
    
    // Update stats
    document.getElementById('totalCertificates').textContent = certificates.length;
    
    let totalHours = 0;
    let totalScore = 0;
    
    certificates.forEach(cert => {
        totalHours += cert.hours || 0;
        totalScore += cert.score || 0;
    });
    
    document.getElementById('totalHours').textContent = totalHours;
    document.getElementById('avgScore').textContent = certificates.length > 0 ? Math.round(totalScore / certificates.length) + '%' : '0%';
    
    if (certificates.length === 0) {
        noCertificates.classList.remove('d-none');
        certificatesContainer.classList.add('d-none');
    } else {
        noCertificates.classList.add('d-none');
        certificatesContainer.classList.remove('d-none');
        
        certificatesList.innerHTML = '';
        
        certificates.forEach((cert, index) => {
            const certificateHTML = `
                <div class="col-lg-6">
                    <div class="certificate-card">
                        <div class="certificate-header">
                            <h5 class="mb-2">${cert.course}</h5>
                            <div class="certificate-badge">
                                <i class="fas fa-check-circle me-2"></i>Verificado
                            </div>
                            <p class="mb-0 opacity-75">SafeIndustrial Academy</p>
                        </div>
                        <div class="certificate-body">
                            <div class="text-center">
                                <i class="fas fa-award certificate-icon text-warning"></i>
                                <h4 class="fw-bold">Certificado de Finalización</h4>
                            </div>
                            
                            <div class="row g-3 mt-3">
                                <div class="col-6">
                                    <p class="text-muted small mb-1">Estudiante</p>
                                    <p class="fw-bold mb-0">${cert.studentName}</p>
                                </div>
                                <div class="col-6">
                                    <p class="text-muted small mb-1">Fecha</p>
                                    <p class="fw-bold mb-0">${cert.date}</p>
                                </div>
                                <div class="col-6">
                                    <p class="text-muted small mb-1">Calificación</p>
                                    <p class="fw-bold mb-0 text-success">${cert.score}%</p>
                                </div>
                                <div class="col-6">
                                    <p class="text-muted small mb-1">Duración</p>
                                    <p class="fw-bold mb-0">${cert.hours} horas</p>
                                </div>
                            </div>
                            
                            <div class="certificate-code">
                                <i class="fas fa-qrcode me-2"></i>
                                <strong>Código:</strong> ${cert.id}
                            </div>
                            
                            <div class="certificate-actions">
                                <button class="btn btn-outline-primary" onclick="viewCertificate(${index})">
                                    <i class="fas fa-eye me-2"></i>Ver
                                </button>
                                <button class="btn btn-primary" onclick="downloadSingleCertificate(${index})">
                                    <i class="fas fa-download me-2"></i>Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            certificatesList.innerHTML += certificateHTML;
        });
    }
}

// View certificate in modal
function viewCertificate(index) {
    const certificates = JSON.parse(localStorage.getItem('certificates') || '[]');
    const cert = certificates[index];
    
    const previewHTML = `
        <div class="certificate-preview-container">
            <div class="certificate-preview">
                <div class="certificate-preview-header">
                    <i class="fas fa-award fa-4x text-warning mb-3"></i>
                    <h2>CERTIFICADO</h2>
                    <h4>DE SEGURIDAD INDUSTRIAL</h4>
                </div>
                
                <div class="certificate-preview-body">
                    <p class="lead">Se otorga el presente certificado a:</p>
                    <h3 class="fw-bold text-success">${cert.studentName}</h3>
                    <p class="lead mt-4">Por haber completado satisfactoriamente la capacitación:</p>
                    <h4 class="fw-bold text-primary">${cert.course}</h4>
                    <p class="text-muted">Con una duración de ${cert.hours} horas y calificación de ${cert.score}%</p>
                </div>
                
                <div class="certificate-preview-footer">
                    <div>
                        <p class="border-top pt-2">Fecha: ${cert.date}</p>
                    </div>
                    <div>
                        <p class="border-top pt-2">Código: ${cert.id}</p>
                    </div>
                    <div>
                        <p class="border-top pt-2">SafeIndustrial Academy</p>
                    </div>
                </div>
                
                <div class="text-center mt-4 pt-4 border-top">
                    <i class="fas fa-qrcode fa-3x text-muted"></i>
                    <p class="text-muted small mt-2">Escanea para verificar autenticidad</p>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('certificatePreview').innerHTML = previewHTML;
    
    const modal = new bootstrap.Modal(document.getElementById('certificateModal'));
    modal.show();
}

// Download certificate as PDF (simulated)
function downloadCertificate() {
    alert('Funcionalidad de descarga de PDF se implementaría con una librería como jsPDF o html2pdf');
}

// Download single certificate
function downloadSingleCertificate(index) {
    viewCertificate(index);
    setTimeout(() => {
        downloadCertificate();
    }, 500);
}

// Download all certificates
function downloadAllCertificates() {
    const certificates = JSON.parse(localStorage.getItem('certificates') || '[]');
    
    if (certificates.length === 0) {
        alert('No tienes certificados para descargar');
        return;
    }
    
    alert(`Preparando ${certificates.length} certificado(s) para descarga...\n\nEsta funcionalidad se implementaría con una librería de generación de PDFs.`);
}

// Verify certificate
function verifyCertificate() {
    const verifyCode = document.getElementById('verifyCode').value.trim();
    const resultDiv = document.getElementById('verifyResult');
    
    if (!verifyCode) {
        resultDiv.innerHTML = '<div class="alert alert-warning"><i class="fas fa-exclamation-triangle me-2"></i>Por favor ingresa un código de certificado.</div>';
        return;
    }
    
    const certificates = JSON.parse(localStorage.getItem('certificates') || '[]');
    const foundCert = certificates.find(cert => cert.id === verifyCode.toUpperCase());
    
    if (foundCert) {
        resultDiv.innerHTML = `
            <div class="verify-success">
                <i class="fas fa-check-circle fa-2x text-success mb-2"></i>
                <h5 class="fw-bold text-success">¡Certificado Válido!</h5>
                <p class="mb-2"><strong>Estudiante:</strong> ${foundCert.studentName}</p>
                <p class="mb-2"><strong>Curso:</strong> ${foundCert.course}</p>
                <p class="mb-2"><strong>Fecha:</strong> ${foundCert.date}</p>
                <p class="mb-2"><strong>Calificación:</strong> ${foundCert.score}%</p>
                <p class="mb-0"><strong>Horas:</strong> ${foundCert.hours} horas</p>
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div class="verify-error">
                <i class="fas fa-times-circle fa-2x text-danger mb-2"></i>
                <h5 class="fw-bold text-danger">Certificado no Encontrado</h5>
                <p class="mb-0">El código ingresado no corresponde a ningún certificado válido en nuestro sistema.</p>
            </div>
        `;
    }
}

// Enter key for verification
document.addEventListener('DOMContentLoaded', function() {
    const verifyCodeInput = document.getElementById('verifyCode');
    if (verifyCodeInput) {
        verifyCodeInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                verifyCertificate();
            }
        });
    }
    
    // Load certificates
    loadCertificates();
});
