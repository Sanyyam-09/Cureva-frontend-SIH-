// config.js - API Configuration for MediTrust Frontend
const API_CONFIG = {
    // Updated with your ngrok URL
    BASE_URL: 'https://809ebbbdd6ea.ngrok-free.app',
    
    // API Endpoints
    ENDPOINTS: {
        // Health Check
        HEALTH: '/api/health',
        ADMIN_HEALTH: '/api/admin/health',
        
        // Authentication
        ADMIN_LOGIN: '/api/admin/auth/login',
        PATIENT_LOGIN: '/api/auth/patient/login',
        DOCTOR_LOGIN: '/api/auth/doctor/login',
        
        // Admin Routes
        ADMIN_PROFILE: '/api/admin/auth/profile',
        ADMIN_DASHBOARD_STATS: '/api/admin/dashboard/stats',
        ADMIN_DASHBOARD_ANALYTICS: '/api/admin/dashboard/analytics',
        
        // Data Endpoints
        HOSPITALS: '/api/hospitals',
        DOCTORS: '/api/doctors',
        PATIENTS: '/api/patients',
        APPOINTMENTS: '/api/appointments',
        
        // Admin Management
        ADMIN_PATIENTS: '/api/admin/manage/patients',
        ADMIN_DOCTORS: '/api/admin/manage/doctors',
        ADMIN_APPOINTMENTS: '/api/admin/manage/appointments',
        ADMIN_EMERGENCIES: '/api/admin/manage/emergencies'
    }
};

// Utility Functions
const ApiUtils = {
    // Make authenticated request
    async makeAuthenticatedRequest(endpoint, options = {}) {
        const token = localStorage.getItem('token');
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` })
            }
        };
        
        const finalOptions = {
            ...defaultOptions,
            ...options,
            headers: {
                ...defaultOptions.headers,
                ...options.headers
            }
        };
        
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, finalOptions);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }
            
            return data;
        } catch (error) {
            console.error('API Request failed:', error);
            throw error;
        }
    },
    
    // Handle login response
    handleLoginResponse(response) {
        if (response.success && response.token) {
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.admin || response.patient || response.doctor));
            return true;
        }
        return false;
    },
    
    // Check if user is logged in
    isLoggedIn() {
        return !!localStorage.getItem('token');
    },
    
    // Logout
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    },
    
    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">×</button>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_CONFIG, ApiUtils };
}