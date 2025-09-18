// auth.js - Authentication JavaScript for MediTrust Frontend
// Updated with ngrok URL: https://809ebbbdd6ea.ngrok-free.app

// Admin Login Function
async function adminLogin(email, password) {
    try {
        const response = await fetch('https://809ebbbdd6ea.ngrok-free.app/api/admin/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const result = await response.json();
        
        if (result.success) {
            ApiUtils.handleLoginResponse(result);
            ApiUtils.showNotification('Admin login successful!', 'success');
            window.location.href = 'admin-dashboard.html';
        } else {
            ApiUtils.showNotification(result.message || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Admin login error:', error);
        ApiUtils.showNotification('Login failed. Please try again.', 'error');
    }
}

// Patient Login Function
async function patientLogin(email, password) {
    try {
        const response = await fetch('https://809ebbbdd6ea.ngrok-free.app/api/auth/patient/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const result = await response.json();
        
        if (result.success) {
            ApiUtils.handleLoginResponse(result);
            ApiUtils.showNotification('Patient login successful!', 'success');
            window.location.href = 'patient-dashboard.html';
        } else {
            ApiUtils.showNotification(result.message || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Patient login error:', error);
        ApiUtils.showNotification('Login failed. Please try again.', 'error');
    }
}

// Doctor Login Function
async function doctorLogin(email, password) {
    try {
        const response = await fetch('https://809ebbbdd6ea.ngrok-free.app/api/auth/doctor/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const result = await response.json();
        
        if (result.success) {
            ApiUtils.handleLoginResponse(result);
            ApiUtils.showNotification('Doctor login successful!', 'success');
            window.location.href = 'doctor-dashboard.html';
        } else {
            ApiUtils.showNotification(result.message || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Doctor login error:', error);
        ApiUtils.showNotification('Login failed. Please try again.', 'error');
    }
}

// Setup Login Forms
function setupLoginForms() {
    // Admin Login Form
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('adminEmail').value;
            const password = document.getElementById('adminPassword').value;
            const submitBtn = document.getElementById('adminLoginBtn');
            
            // Show loading
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="loading"></span> Logging in...';
            
            await adminLogin(email, password);
            
            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Login';
        });
    }
    
    // Patient Login Form
    const patientLoginForm = document.getElementById('patientLoginForm');
    if (patientLoginForm) {
        patientLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('patientEmail').value;
            const password = document.getElementById('patientPassword').value;
            const submitBtn = document.getElementById('patientLoginBtn');
            
            // Show loading
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="loading"></span> Logging in...';
            
            await patientLogin(email, password);
            
            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Login';
        });
    }
    
    // Doctor Login Form
    const doctorLoginForm = document.getElementById('doctorLoginForm');
    if (doctorLoginForm) {
        doctorLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('doctorEmail').value;
            const password = document.getElementById('doctorPassword').value;
            const submitBtn = document.getElementById('doctorLoginBtn');
            
            // Show loading
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="loading"></span> Logging in...';
            
            await doctorLogin(email, password);
            
            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Login';
        });
    }
}

// Check authentication on protected pages
function requireAuth() {
    if (!ApiUtils.isLoggedIn()) {
        ApiUtils.showNotification('Please login to access this page', 'warning');
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

// Initialize authentication when page loads
document.addEventListener('DOMContentLoaded', function() {
    setupLoginForms();
    
    // Add logout buttons functionality
    const logoutButtons = document.querySelectorAll('.logout-btn');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                ApiUtils.logout();
            }
        });
    });
});