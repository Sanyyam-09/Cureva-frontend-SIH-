// dashboard.js - Dashboard JavaScript for MediTrust Frontend
// Updated with ngrok URL: https://809ebbbdd6ea.ngrok-free.app

// Load dashboard data
async function loadDashboardData() {
    try {
        // Show loading
        document.getElementById('dashboardContent').innerHTML = '<div class="text-center"><span class="loading"></span> Loading dashboard...</div>';
        
        const data = await ApiUtils.makeAuthenticatedRequest('/api/admin/dashboard/stats');
        
        if (data.success) {
            displayDashboardStats(data.data);
        } else {
            ApiUtils.showNotification('Failed to load dashboard data', 'error');
        }
    } catch (error) {
        console.error('Dashboard load error:', error);
        ApiUtils.showNotification('Error loading dashboard', 'error');
    }
}

// Display dashboard statistics
function displayDashboardStats(data) {
    const { overview, recentActivity, permissions } = data;
    
    const dashboardHTML = `
        <div class="dashboard-stats">
            <div class="stat-card hospitals">
                <div class="stat-number">${overview.totalHospitals || 0}</div>
                <div class="stat-label">Total Hospitals</div>
            </div>
            <div class="stat-card doctors">
                <div class="stat-number">${overview.totalDoctors || 0}</div>
                <div class="stat-label">Total Doctors</div>
            </div>
            <div class="stat-card patients">
                <div class="stat-number">${overview.totalPatients || 0}</div>
                <div class="stat-label">Total Patients</div>
            </div>
            <div class="stat-card appointments">
                <div class="stat-number">${overview.totalAppointments || 0}</div>
                <div class="stat-label">Total Appointments</div>
            </div>
        </div>
        
        <div class="card">
            <div class="card-header">Recent Appointments</div>
            <div class="table-container">
                ${displayRecentAppointments(recentActivity.appointments)}
            </div>
        </div>
        
        <div class="card">
            <div class="card-header">Emergency Alerts</div>
            <div class="table-container">
                ${displayEmergencies(recentActivity.emergencies)}
            </div>
        </div>
    `;
    
    document.getElementById('dashboardContent').innerHTML = dashboardHTML;
}

// Display recent appointments
function displayRecentAppointments(appointments) {
    if (!appointments || appointments.length === 0) {
        return '<p class="text-center">No recent appointments</p>';
    }
    
    const tableHTML = `
        <table class="table">
            <thead>
                <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${appointments.map(appointment => `
                    <tr>
                        <td>${appointment.patientId?.name || 'N/A'}</td>
                        <td>${appointment.doctorId?.name || 'N/A'}</td>
                        <td>${new Date(appointment.appointmentDate).toLocaleDateString()}</td>
                        <td><span class="badge ${appointment.status}">${appointment.status}</span></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    return tableHTML;
}

// Display emergencies
function displayEmergencies(emergencies) {
    if (!emergencies || emergencies.length === 0) {
        return '<p class="text-center">No active emergencies</p>';
    }
    
    const tableHTML = `
        <table class="table">
            <thead>
                <tr>
                    <th>Patient</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Time</th>
                </tr>
            </thead>
            <tbody>
                ${emergencies.map(emergency => `
                    <tr>
                        <td>${emergency.patientId?.name || 'N/A'}</td>
                        <td><span class="badge ${emergency.priority}">${emergency.priority}</span></td>
                        <td><span class="badge ${emergency.status}">${emergency.status}</span></td>
                        <td>${new Date(emergency.createdAt).toLocaleString()}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    return tableHTML;
}

// Load hospitals data
async function loadHospitals() {
    try {
        const response = await fetch('https://809ebbbdd6ea.ngrok-free.app/api/hospitals');
        const hospitals = await response.json();
        
        displayHospitals(hospitals);
    } catch (error) {
        console.error('Load hospitals error:', error);
        ApiUtils.showNotification('Error loading hospitals', 'error');
    }
}

// Display hospitals
function displayHospitals(hospitals) {
    if (!hospitals || hospitals.length === 0) {
        document.getElementById('hospitalsContent').innerHTML = '<p class="text-center">No hospitals found</p>';
        return;
    }
    
    const hospitalsHTML = `
        <div class="search-filter-bar">
            <input type="text" class="search-input" placeholder="Search hospitals..." onkeyup="filterHospitals(this.value)">
            <select class="filter-select" onchange="filterHospitalsByCity(this.value)">
                <option value="">All Cities</option>
                <option value="Raipur">Raipur</option>
                <option value="Durg">Durg</option>
                <option value="Baloda Bazar">Baloda Bazar</option>
            </select>
        </div>
        
        <div class="hospitals-grid" id="hospitalsGrid">
            ${hospitals.map(hospital => `
                <div class="card hospital-card" data-city="${hospital.city}" data-name="${hospital.name.toLowerCase()}">
                    <div class="card-header">${hospital.name}</div>
                    <p><strong>Address:</strong> ${hospital.address}</p>
                    <p><strong>City:</strong> ${hospital.city}</p>
                    <p><strong>Phone:</strong> ${hospital.phone}</p>
                    <p><strong>Type:</strong> ${hospital.type}</p>
                    <div class="specialties">
                        <strong>Specialties:</strong>
                        ${(hospital.specialties || []).map(spec => `<span class="badge">${spec}</span>`).join(' ')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    document.getElementById('hospitalsContent').innerHTML = hospitalsHTML;
}

// Filter hospitals by search
function filterHospitals(searchTerm) {
    const cards = document.querySelectorAll('.hospital-card');
    const term = searchTerm.toLowerCase();
    
    cards.forEach(card => {
        const name = card.getAttribute('data-name');
        if (name.includes(term)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Filter hospitals by city
function filterHospitalsByCity(city) {
    const cards = document.querySelectorAll('.hospital-card');
    
    cards.forEach(card => {
        const cardCity = card.getAttribute('data-city');
        if (!city || cardCity === city) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Load doctors data
async function loadDoctors() {
    try {
        const response = await fetch('https://809ebbbdd6ea.ngrok-free.app/api/doctors');
        const doctors = await response.json();
        
        displayDoctors(doctors);
    } catch (error) {
        console.error('Load doctors error:', error);
        ApiUtils.showNotification('Error loading doctors', 'error');
    }
}

// Display doctors
function displayDoctors(doctors) {
    if (!doctors || doctors.length === 0) {
        document.getElementById('doctorsContent').innerHTML = '<p class="text-center">No doctors found</p>';
        return;
    }
    
    const doctorsHTML = `
        <div class="search-filter-bar">
            <input type="text" class="search-input" placeholder="Search doctors..." onkeyup="filterDoctors(this.value)">
            <select class="filter-select" onchange="filterDoctorsBySpecialty(this.value)">
                <option value="">All Specialties</option>
                <option value="Cardiologist">Cardiologist</option>
                <option value="General Physician">General Physician</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Dentist">Dentist</option>
                <option value="Ophthalmologist">Ophthalmologist</option>
                <option value="Orthopedic">Orthopedic</option>
                <option value="Psychiatrist">Psychiatrist</option>
            </select>
        </div>
        
        <div class="doctors-grid" id="doctorsGrid">
            ${doctors.map(doctor => `
                <div class="card doctor-card" data-specialty="${doctor.specialty}" data-name="${doctor.name.toLowerCase()}">
                    <div class="card-header">${doctor.name}</div>
                    <p><strong>Specialty:</strong> ${doctor.specialty}</p>
                    <p><strong>Experience:</strong> ${doctor.experience} years</p>
                    <p><strong>Qualification:</strong> ${doctor.qualification}</p>
                    <p><strong>City:</strong> ${doctor.city}</p>
                    <p><strong>Consultation Fee:</strong> ₹${doctor.consultationFee}</p>
                    <p><strong>Phone:</strong> ${doctor.phone}</p>
                </div>
            `).join('')}
        </div>
    `;
    
    document.getElementById('doctorsContent').innerHTML = doctorsHTML;
}

// Filter doctors by search
function filterDoctors(searchTerm) {
    const cards = document.querySelectorAll('.doctor-card');
    const term = searchTerm.toLowerCase();
    
    cards.forEach(card => {
        const name = card.getAttribute('data-name');
        if (name.includes(term)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Filter doctors by specialty
function filterDoctorsBySpecialty(specialty) {
    const cards = document.querySelectorAll('.doctor-card');
    
    cards.forEach(card => {
        const cardSpecialty = card.getAttribute('data-specialty');
        if (!specialty || cardSpecialty === specialty) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Test connection to backend
async function testConnection() {
    try {
        const response = await fetch('https://809ebbbdd6ea.ngrok-free.app/api/health');
        const result = await response.json();
        
        if (result.success) {
            ApiUtils.showNotification('Backend connection successful!', 'success');
            document.getElementById('connectionStatus').innerHTML = '<span style="color: green;">✅ Connected</span>';
        } else {
            ApiUtils.showNotification('Backend connection failed', 'error');
            document.getElementById('connectionStatus').innerHTML = '<span style="color: red;">❌ Disconnected</span>';
        }
    } catch (error) {
        console.error('Connection test error:', error);
        ApiUtils.showNotification('Backend connection failed', 'error');
        document.getElementById('connectionStatus').innerHTML = '<span style="color: red;">❌ Disconnected</span>';
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Add test connection button functionality
    const testBtn = document.getElementById('testConnectionBtn');
    if (testBtn) {
        testBtn.addEventListener('click', testConnection);
    }
    
    // Load appropriate content based on page
    if (document.getElementById('dashboardContent')) {
        loadDashboardData();
    }
    
    if (document.getElementById('hospitalsContent')) {
        loadHospitals();
    }
    
    if (document.getElementById('doctorsContent')) {
        loadDoctors();
    }
});