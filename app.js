// Ayushman Mitra - Main Application JavaScript
// Demo Mode Only - No Real Data

// ==================== GLOBAL STATE ====================
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let currentLanguage = localStorage.getItem('language') || 'en';
let hospitalsData = [];
let statesData = [];
let citiesData = {};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    loadStatesData(); // Load first
    loadHospitalsData();
    initializeApp();
    checkAuth();
    setupLanguageSelector();
    populateStateDropdowns();
});

function initializeApp() {
    // Load user state
    if (currentUser) {
        updateUIForLoggedInUser();
    }
    
    // Setup floating help button
    setupFloatingHelp();
    
    // Setup accessibility mode
    if (localStorage.getItem('seniorMode') === 'true') {
        document.body.classList.add('senior-mode');
    }
}

// ==================== LANGUAGE SUPPORT ====================
const translations = {
    en: {
        welcome: "Welcome to Ayushman Mitra",
        login: "Login / Register",
        logout: "Logout",
        profile: "Profile",
        dashboard: "Dashboard"
    },
    hi: {
        welcome: "आयुष्मान मित्र में आपका स्वागत है",
        login: "लॉगिन / रजिस्टर",
        logout: "लॉगआउट",
        profile: "प्रोफ़ाइल",
        dashboard: "डैशबोर्ड"
    },
    mr: {
        welcome: "आयुष्मान मित्र मध्ये आपले स्वागत आहे",
        login: "लॉगिन / नोंदणी",
        logout: "लॉगआउट",
        profile: "प्रोफाइल",
        dashboard: "डॅशबोर्ड"
    }
};

function changeLanguage() {
    const select = document.getElementById('languageSelect');
    if (select) {
        currentLanguage = select.value;
        localStorage.setItem('language', currentLanguage);
        updateLanguageUI();
    }
}

function setupLanguageSelector() {
    const select = document.getElementById('languageSelect');
    if (select) {
        select.value = currentLanguage;
        select.addEventListener('change', changeLanguage);
    }
}

function updateLanguageUI() {
    // Update UI elements based on language
    // This is a simplified version - can be expanded
    console.log('Language changed to:', currentLanguage);
}

// ==================== AUTHENTICATION ====================
let loginStep = 1;
const DEMO_OTPS = {
    mobile: '123456',
    email: '654321',
    aadhaar: '111111'
};

function showLoginStep(step) {
    loginStep = step;
    const steps = document.querySelectorAll('.login-step');
    steps.forEach((s, idx) => {
        s.classList.toggle('hidden', idx + 1 !== step);
    });
    updateProgressBar(step);
}

function updateProgressBar(step) {
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach((s, idx) => {
        s.classList.remove('active', 'completed');
        if (idx + 1 < step) {
            s.classList.add('completed');
        } else if (idx + 1 === step) {
            s.classList.add('active');
        }
    });
    
    const lines = document.querySelectorAll('.progress-line');
    lines.forEach((l, idx) => {
        l.classList.toggle('completed', idx + 1 < step);
    });
}

function verifyMobile() {
    const mobile = document.getElementById('mobileNumber')?.value;
    const otp = document.getElementById('mobileOTP')?.value;
    
    if (!mobile || mobile.length !== 10) {
        showToast('Please enter a valid 10-digit mobile number', 'error');
        return;
    }
    
    if (!otp) {
        showToast('Please enter OTP', 'error');
        return;
    }
    
    if (otp === DEMO_OTPS.mobile) {
        showToast('Mobile verified successfully!', 'success');
        setTimeout(() => showLoginStep(2), 1000);
    } else {
        showToast('Invalid OTP. Demo OTP: 123456', 'error');
    }
}

function verifyEmail() {
    const email = document.getElementById('emailAddress')?.value;
    const otp = document.getElementById('emailOTP')?.value;
    
    if (!email || !email.includes('@')) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    if (!otp) {
        showToast('Please enter OTP', 'error');
        return;
    }
    
    if (otp === DEMO_OTPS.email) {
        showToast('Email verified successfully!', 'success');
        setTimeout(() => showLoginStep(3), 1000);
    } else {
        showToast('Invalid OTP. Demo OTP: 654321', 'error');
    }
}

function verifyAadhaar() {
    const aadhaar = document.getElementById('aadhaarNumber')?.value;
    const otp = document.getElementById('aadhaarOTP')?.value;
    
    if (!aadhaar || aadhaar.length !== 12) {
        showToast('Please enter a valid 12-digit Aadhaar number', 'error');
        return;
    }
    
    if (!otp) {
        showToast('Please enter OTP', 'error');
        return;
    }
    
    if (otp === DEMO_OTPS.aadhaar) {
        // Create demo user
        currentUser = {
            id: Date.now().toString(),
            mobile: document.getElementById('mobileNumber')?.value || '9876543210',
            email: document.getElementById('emailAddress')?.value || 'user@demo.com',
            aadhaar: aadhaar,
            name: 'Demo User',
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showToast('Login successful! Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    } else {
        showToast('Invalid OTP. Demo OTP: 111111', 'error');
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        showToast('Logged out successfully', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

function checkAuth() {
    if (currentUser && !window.location.pathname.includes('login.html') && !window.location.pathname.includes('index.html')) {
        // User is logged in
        updateUIForLoggedInUser();
    }
}

function updateUIForLoggedInUser() {
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn && currentUser) {
        loginBtn.textContent = 'Profile';
        loginBtn.onclick = () => window.location.href = 'profile.html';
    }
    
    // Add logout button to header if not exists
    if (currentUser && !document.querySelector('.logout-btn')) {
        const nav = document.querySelector('.main-nav');
        if (nav) {
            const logoutBtn = document.createElement('button');
            logoutBtn.className = 'nav-btn logout-btn';
            logoutBtn.textContent = 'Logout';
            logoutBtn.onclick = logout;
            nav.appendChild(logoutBtn);
        }
    }
}

// ==================== TOAST NOTIFICATIONS ====================
function showToast(message, type = 'info') {
    // Remove existing toasts
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==================== FLOATING HELP ====================
function setupFloatingHelp() {
    const helpBtn = document.querySelector('.floating-help-btn');
    if (helpBtn) {
        helpBtn.addEventListener('click', showHelp);
    }
}

function showHelp() {
    const modal = createModal('Need Help?', `
        <div class="help-options">
            <button class="btn btn-primary btn-block mb-20" onclick="callAgent(); closeModal();">
                📞 Call Agent
            </button>
            <button class="btn btn-primary btn-block mb-20" onclick="requestVolunteer(); closeModal();">
                🏠 Request Volunteer
            </button>
            <button class="btn btn-secondary btn-block" onclick="window.location.href='faq.html'; closeModal();">
                ❓ View FAQs
            </button>
        </div>
    `);
    showModal(modal);
}

function callAgent() {
    showAgentSupport();
}

function requestVolunteer() {
    showVolunteerRequest();
}

// ==================== AGENT SUPPORT ====================
function showAgentSupport() {
    const agentInfo = {
        name: 'Rajesh Kumar',
        region: 'Maharashtra',
        verified: true,
        phone: '1800-123-4567 (Demo)'
    };
    
    const modal = createModal('Agent Support', `
        <div class="agent-preview">
            <div class="agent-card">
                <div class="agent-avatar">👨‍💼</div>
                <h3>${agentInfo.name}</h3>
                <p>📍 Region: ${agentInfo.region}</p>
                <span class="verified-badge">✅ Verified Agent</span>
            </div>
            <div class="agent-help-options">
                <h4>How can our agent help you?</h4>
                <ul class="help-list">
                    <li>✅ Check your approval chances</li>
                    <li>✅ Explain cashless process</li>
                    <li>✅ Guide on required documents</li>
                    <li>✅ Explain common rejection reasons</li>
                </ul>
                <button class="btn btn-primary btn-block mt-20" onclick="confirmAgentCall(); closeModal();">
                    Request Agent Callback
                </button>
            </div>
        </div>
    `);
    showModal(modal);
}

function confirmAgentCall() {
    showToast('Agent will contact you shortly (Demo Mode)', 'success');
    // In real app, this would trigger backend notification
}

// ==================== VOLUNTEER SUPPORT ====================
function showVolunteerRequest() {
    const modal = createModal('Request Volunteer Visit', `
        <div class="volunteer-form">
            <p class="step-description">A volunteer will visit your home to help you apply for Ayushman card offline.</p>
            <div class="form-group">
                <label>Full Address</label>
                <textarea id="volunteerAddress" rows="3" placeholder="Enter your complete address"></textarea>
            </div>
            <div class="form-group">
                <label>Preferred Date</label>
                <input type="date" id="volunteerDate" min="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="form-group">
                <label>Preferred Time</label>
                <select id="volunteerTime">
                    <option>Morning (9 AM - 12 PM)</option>
                    <option>Afternoon (12 PM - 4 PM)</option>
                    <option>Evening (4 PM - 7 PM)</option>
                </select>
            </div>
            <button class="btn btn-primary btn-block" onclick="submitVolunteerRequest(); closeModal();">
                Submit Request
            </button>
        </div>
    `);
    showModal(modal);
}

function submitVolunteerRequest() {
    const address = document.getElementById('volunteerAddress')?.value;
    if (!address) {
        showToast('Please enter your address', 'error');
        return;
    }
    showToast('Volunteer request submitted! Status: Requested (Demo)', 'success');
}

// ==================== MODAL SYSTEM ====================
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeModal()">&times;</button>
            <h2>${title}</h2>
            ${content}
        </div>
    `;
    return modal;
}

function showModal(modal) {
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);
}

function closeModal() {
    const modal = document.querySelector('.modal.active');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    }
}

// Close modal on outside click
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        closeModal();
    }
});

// ==================== SENIOR CITIZEN MODE ====================
function toggleSeniorMode() {
    document.body.classList.toggle('senior-mode');
    const isEnabled = document.body.classList.contains('senior-mode');
    localStorage.setItem('seniorMode', isEnabled);
    showToast(isEnabled ? 'Senior Citizen Mode Enabled' : 'Senior Citizen Mode Disabled', 'success');
}

// ==================== HOSPITALS DATA ====================
function loadHospitalsData() {
    // Generate demo hospitals data
    // 28 states × 12 cities × 20+ hospitals = 6720+ hospitals
    const states = ['Maharashtra', 'Gujarat', 'Karnataka', 'Tamil Nadu', 'Delhi', 'Rajasthan', 'Uttar Pradesh', 'West Bengal', 'Madhya Pradesh', 'Bihar', 'Andhra Pradesh', 'Telangana', 'Kerala', 'Punjab', 'Haryana', 'Jharkhand', 'Odisha', 'Assam', 'Chhattisgarh', 'Himachal Pradesh', 'Uttarakhand', 'Jammu and Kashmir', 'Manipur', 'Meghalaya', 'Nagaland', 'Tripura', 'Sikkim', 'Goa'];
    const cityNames = ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Thane', 'Kalyan', 'Vasai', 'Navi Mumbai', 'Amravati', 'Kolhapur'];
    
    hospitalsData = [];
    let hospitalId = 1;
    
    states.forEach(state => {
        cityNames.forEach((city, cityIdx) => {
            for (let i = 0; i < 20; i++) {
                hospitalsData.push({
                    id: hospitalId++,
                    name: `${city} ${getHospitalType(i)} Hospital ${i + 1}`,
                    city: city,
                    state: state,
                    rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
                    cashless: Math.random() > 0.2, // 80% cashless
                    verified: Math.random() > 0.3, // 70% verified
                    distance: (Math.random() * 20 + 1).toFixed(1), // 1-21 km
                    lastUpdated: '2024-01-15',
                    rejectionRate: (Math.random() * 15).toFixed(1) // 0-15%
                });
            }
        });
    });
    
    localStorage.setItem('hospitalsData', JSON.stringify(hospitalsData));
}

function getHospitalType(index) {
    const types = ['General', 'Multi-Specialty', 'Super Specialty', 'Cardiac', 'Cancer', 'Orthopedic', 'Maternity', 'Pediatric'];
    return types[index % types.length];
}

function loadStatesData() {
    statesData = ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];
    
    // Generate cities for each state
    const baseCities = ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Thane', 'Kalyan', 'Vasai', 'Navi Mumbai', 'Amravati', 'Kolhapur'];
    statesData.forEach(state => {
        citiesData[state] = baseCities.map(city => `${city} (${state})`);
    });
}

// ==================== HOSPITAL SEARCH & FILTER ====================
function searchHospitals() {
    const query = document.getElementById('hospitalSearch')?.value.toLowerCase() || '';
    const state = document.getElementById('filterState')?.value || '';
    const city = document.getElementById('filterCity')?.value || '';
    const cashlessOnly = document.getElementById('filterCashless')?.checked || false;
    const verifiedOnly = document.getElementById('filterVerified')?.checked || false;
    const minRating = parseFloat(document.getElementById('filterRating')?.value) || 0;
    const sortBy = document.getElementById('sortBy')?.value || 'rating';
    
    let filtered = hospitalsData.filter(h => {
        const matchesQuery = !query || h.name.toLowerCase().includes(query) || h.city.toLowerCase().includes(query);
        const matchesState = !state || h.state === state;
        const matchesCity = !city || h.city === city;
        const matchesCashless = !cashlessOnly || h.cashless;
        const matchesVerified = !verifiedOnly || h.verified;
        const matchesRating = parseFloat(h.rating) >= minRating;
        
        return matchesQuery && matchesState && matchesCity && matchesCashless && matchesVerified && matchesRating;
    });
    
    // Sort
    filtered.sort((a, b) => {
        if (sortBy === 'rating') return parseFloat(b.rating) - parseFloat(a.rating);
        if (sortBy === 'distance') return parseFloat(a.distance) - parseFloat(b.distance);
        return a.name.localeCompare(b.name);
    });
    
    displayHospitals(filtered);
    updateHospitalCount(filtered.length);
}

function displayHospitals(hospitals, page = 1) {
    const container = document.getElementById('hospitalsContainer');
    if (!container) return;
    
    const perPage = 10;
    const start = (page - 1) * perPage;
    const end = start + perPage;
    const pageHospitals = hospitals.slice(start, end);
    
    container.innerHTML = pageHospitals.map(h => `
        <div class="hospital-card">
            <div class="hospital-header">
                <h3>${h.name}</h3>
                ${h.verified ? '<span class="verified-badge">✅ Verified</span>' : ''}
                ${parseFloat(h.rejectionRate) > 10 ? '<span class="warning-badge" title="Higher rejection rate">⚠️ Warning</span>' : ''}
            </div>
            <div class="hospital-details">
                <p>📍 ${h.city}, ${h.state}</p>
                <p>⭐ Rating: ${h.rating}/5.0</p>
                <p>💰 Cashless: ${h.cashless ? '✅ Yes' : '❌ No'}</p>
                <p>📏 Distance: ${h.distance} km</p>
                <p>📅 Last Updated: ${h.lastUpdated}</p>
            </div>
            <div class="hospital-actions">
                <button class="btn btn-primary btn-small" onclick="selectHospital(${h.id})">Select Hospital</button>
                <button class="btn btn-secondary btn-small" onclick="callHospital(${h.id})">📞 Call</button>
            </div>
        </div>
    `).join('');
    
    // Pagination
    const totalPages = Math.ceil(hospitals.length / perPage);
    if (totalPages > 1) {
        container.innerHTML += createPagination(page, totalPages, (p) => displayHospitals(hospitals, p));
    }
}

function createPagination(current, total, onClick) {
    let html = '<div class="pagination">';
    for (let i = 1; i <= total; i++) {
        html += `<button class="pagination-btn ${i === current ? 'active' : ''}" onclick="(${onClick.toString().replace('p', i)})()">${i}</button>`;
    }
    html += '</div>';
    return html;
}

function updateHospitalCount(count) {
    const counter = document.getElementById('hospitalCount');
    if (counter) counter.textContent = `Found ${count} hospitals`;
}

function selectHospital(id) {
    const hospital = hospitalsData.find(h => h.id === id);
    if (hospital) {
        localStorage.setItem('selectedHospital', JSON.stringify(hospital));
        showToast(`Selected: ${hospital.name}`, 'success');
        if (currentUser) {
            window.location.href = 'dashboard.html';
        }
    }
}

function callHospital(id) {
    showToast('Calling hospital... (Demo Mode)', 'info');
}

// ==================== PROFILE MANAGEMENT ====================
function loadUserProfile() {
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load profile from localStorage or create default
    let profile = JSON.parse(localStorage.getItem(`profile_${currentUser.id}`)) || {
        name: 'Demo User',
        gender: '',
        age: '',
        dob: '',
        mobile: currentUser.mobile,
        email: currentUser.email,
        state: '',
        city: '',
        district: '',
        pincode: '',
        cardStatus: 'Not Applied',
        cardNumber: '',
        familyId: '',
        familyMembers: [],
        documents: {
            aadhaar: { uploaded: false, masked: 'XXXX XXXX XXXX' },
            incomeProof: { uploaded: false },
            rationProof: { uploaded: false }
        },
        supportHistory: [],
        notifications: []
    };
    
    displayProfile(profile);
}

function displayProfile(profile) {
    // Update form fields
    const fields = ['name', 'gender', 'age', 'dob', 'mobile', 'email', 'state', 'city', 'district', 'pincode'];
    fields.forEach(field => {
        const el = document.getElementById(`profile_${field}`);
        if (el) el.value = profile[field] || '';
    });
    
    // Update card status
    const statusEl = document.getElementById('cardStatus');
    if (statusEl) statusEl.textContent = profile.cardStatus;
    
    // Calculate completeness
    const completeness = calculateProfileCompleteness(profile);
    const completenessEl = document.getElementById('profileCompleteness');
    if (completenessEl) {
        completenessEl.textContent = `${completeness}% Complete`;
        completenessEl.style.width = `${completeness}%`;
    }
    
    // Display family members
    displayFamilyMembers(profile.familyMembers || []);
    
    // Display support history
    displaySupportHistory(profile.supportHistory || []);
    
    // Display notifications
    displayNotifications(profile.notifications || []);
}

function calculateProfileCompleteness(profile) {
    const fields = ['name', 'gender', 'age', 'mobile', 'email', 'state', 'city', 'pincode'];
    const filled = fields.filter(f => profile[f] && profile[f].toString().trim() !== '').length;
    return Math.round((filled / fields.length) * 100);
}

function saveProfile() {
    if (!currentUser) return;
    
    const profile = {
        name: document.getElementById('profile_name')?.value || '',
        gender: document.getElementById('profile_gender')?.value || '',
        age: document.getElementById('profile_age')?.value || '',
        dob: document.getElementById('profile_dob')?.value || '',
        mobile: document.getElementById('profile_mobile')?.value || '',
        email: document.getElementById('profile_email')?.value || '',
        state: document.getElementById('profile_state')?.value || '',
        city: document.getElementById('profile_city')?.value || '',
        district: document.getElementById('profile_district')?.value || '',
        pincode: document.getElementById('profile_pincode')?.value || '',
        cardStatus: document.getElementById('cardStatus')?.textContent || 'Not Applied',
        familyMembers: getFamilyMembers(),
        documents: getDocuments(),
        supportHistory: JSON.parse(localStorage.getItem(`supportHistory_${currentUser.id}`)) || [],
        notifications: JSON.parse(localStorage.getItem(`notifications_${currentUser.id}`)) || []
    };
    
    localStorage.setItem(`profile_${currentUser.id}`, JSON.stringify(profile));
    showToast('Profile saved successfully!', 'success');
    loadUserProfile(); // Refresh
}

function getFamilyMembers() {
    // Extract from form
    return []; // Simplified
}

function getDocuments() {
    return {
        aadhaar: { uploaded: false, masked: 'XXXX XXXX XXXX' },
        incomeProof: { uploaded: false },
        rationProof: { uploaded: false }
    };
}

function displayFamilyMembers(members) {
    const container = document.getElementById('familyMembersList');
    if (!container) return;
    
    if (members.length === 0) {
        container.innerHTML = '<p>No family members added yet.</p>';
        return;
    }
    
    container.innerHTML = members.map(m => `
        <div class="family-member-card">
            <h4>${m.name}</h4>
            <p>Relation: ${m.relation}</p>
            <p>Age: ${m.age}</p>
            <p>Covered: ${m.covered ? 'Yes' : 'No'}</p>
        </div>
    `).join('');
}

function displaySupportHistory(history) {
    const container = document.getElementById('supportHistoryList');
    if (!container) return;
    
    if (history.length === 0) {
        container.innerHTML = '<p>No support history yet.</p>';
        return;
    }
    
    container.innerHTML = history.map(h => `
        <div class="support-item">
            <h4>${h.type}</h4>
            <p>${h.date}</p>
            <p>${h.description}</p>
            <span class="status-chip status-${h.status}">${h.status}</span>
        </div>
    `).join('');
}

function displayNotifications(notifications) {
    const container = document.getElementById('notificationsList');
    if (!container) return;
    
    if (notifications.length === 0) {
        container.innerHTML = '<p>No notifications yet.</p>';
        return;
    }
    
    container.innerHTML = notifications.map(n => `
        <div class="notification-item ${n.read ? 'read' : 'unread'}">
            <h4>${n.title}</h4>
            <p>${n.message}</p>
            <span class="notification-time">${n.time}</span>
        </div>
    `).join('');
}

// ==================== STATE/CITY DROPDOWNS ====================
function populateStateDropdowns() {
    const stateSelects = document.querySelectorAll('#profile_state, #filterState');
    stateSelects.forEach(select => {
        if (select && select.options.length <= 1) {
            statesData.forEach(state => {
                const option = document.createElement('option');
                option.value = state;
                option.textContent = state;
                select.appendChild(option);
            });
        }
    });
}

function updateCities() {
    const stateSelect = document.getElementById('profile_state') || document.getElementById('filterState');
    const citySelect = document.getElementById('profile_city') || document.getElementById('filterCity');
    
    if (!stateSelect || !citySelect) return;
    
    const state = stateSelect.value;
    citySelect.innerHTML = '<option value="">Select City</option>';
    
    if (state && citiesData[state]) {
        citiesData[state].forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            citySelect.appendChild(option);
        });
    }
}

// Initialize city dropdowns
document.addEventListener('DOMContentLoaded', function() {
    const stateSelects = document.querySelectorAll('#profile_state, #filterState');
    stateSelects.forEach(select => {
        if (select) {
            select.addEventListener('change', updateCities);
        }
    });
});

// ==================== CASE TIMELINE ====================
function displayCaseTimeline(caseId) {
    const timeline = [
        { step: 'Applied', date: '2024-01-10', status: 'completed', icon: '📝' },
        { step: 'Agent Contacted', date: '2024-01-12', status: 'completed', icon: '👨‍💼' },
        { step: 'Hospital Visited', date: '2024-01-15', status: 'completed', icon: '🏥' },
        { step: 'Case Closed', date: '2024-01-20', status: 'pending', icon: '✅' }
    ];
    
    const container = document.getElementById('caseTimeline');
    if (!container) return;
    
    container.innerHTML = timeline.map(item => `
        <div class="timeline-item ${item.status}">
            <div class="timeline-icon">${item.icon}</div>
            <div class="timeline-content">
                <h4>${item.step}</h4>
                <p>${item.date}</p>
            </div>
        </div>
    `).join('');
}

// ==================== POST-HOSPITAL FEEDBACK ====================
function showHospitalFeedback() {
    const modal = createModal('Hospital Visit Feedback', `
        <div class="feedback-form">
            <div class="form-group">
                <label>Did you receive cashless treatment?</label>
                <select id="feedbackCashless">
                    <option value="">Select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                </select>
            </div>
            <div class="form-group">
                <label>Rate the hospital (1-5)</label>
                <input type="number" id="feedbackRating" min="1" max="5" value="5">
            </div>
            <div class="form-group">
                <label>Any issues? (Optional)</label>
                <textarea id="feedbackIssues" rows="3" placeholder="Describe any issues you faced"></textarea>
            </div>
            <button class="btn btn-primary btn-block" onclick="submitFeedback(); closeModal();">
                Submit Feedback
            </button>
        </div>
    `);
    showModal(modal);
}

function submitFeedback() {
    const cashless = document.getElementById('feedbackCashless')?.value;
    const rating = document.getElementById('feedbackRating')?.value;
    
    if (!cashless) {
        showToast('Please select cashless status', 'error');
        return;
    }
    
    showToast('Thank you for your feedback!', 'success');
}

// ==================== EXPORT FOR GLOBAL USE ====================
window.verifyMobile = verifyMobile;
window.verifyEmail = verifyEmail;
window.verifyAadhaar = verifyAadhaar;
window.logout = logout;
window.showHelp = showHelp;
window.showAgentSupport = showAgentSupport;
window.showVolunteerRequest = showVolunteerRequest;
window.callAgent = callAgent;
window.requestVolunteer = requestVolunteer;
window.confirmAgentCall = confirmAgentCall;
window.submitVolunteerRequest = submitVolunteerRequest;
window.closeModal = closeModal;
window.toggleSeniorMode = toggleSeniorMode;
window.searchHospitals = searchHospitals;
window.displayHospitals = displayHospitals;
window.selectHospital = selectHospital;
window.callHospital = callHospital;
window.saveProfile = saveProfile;
window.loadUserProfile = loadUserProfile;
window.updateCities = updateCities;
window.displayCaseTimeline = displayCaseTimeline;
window.showHospitalFeedback = showHospitalFeedback;
window.submitFeedback = submitFeedback;

