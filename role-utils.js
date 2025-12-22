// Role-based utility functions for AgriTech

// Role-based page mapping
const ROLE_PAGES = {
    'farmer': {
        dashboard: 'farmer.html',
        name: 'Farmer Network',
        icon: '🚜',
        description: 'Connect with buyers, access farming tools, and get agricultural insights'
    },
    'buyer': {
        dashboard: 'buyer-dashboard.html',
        name: 'Buyer Dashboard',
        icon: '🛒',
        description: 'Source fresh produce, connect with farmers, and manage purchases'
    },
    'equipment': {
        dashboard: 'shopkeeper.html',
        name: 'Equipment Directory',
        icon: '🔧',
        description: 'Manage equipment listings, connect with farmers, and expand business'
    },
    'grocery': {
        dashboard: 'organic.html',
        name: 'Organic Farming Hub',
        icon: '🏪',
        description: 'Access organic produce, sustainable practices, and supply chain'
    },
    'tractor-owner': {
        dashboard: 'tractor-owner-dashboard.html',
        name: 'Tractor Owner Dashboard',
        icon: '🚛',
        description: 'Manage your tractor fleet, handle booking requests, and track earnings'
    }
};

// Get current user role
function getCurrentUserRole() {
    return localStorage.getItem('userRole') || null;
}

// Get role-specific dashboard URL
function getRoleDashboard(role = null) {
    const userRole = role || getCurrentUserRole();
    if (!userRole) return 'main.html';
    return ROLE_PAGES[userRole]?.dashboard || 'main.html';
}

// Get role information
function getRoleInfo(role = null) {
    const userRole = role || getCurrentUserRole();
    if (!userRole) return null;
    return ROLE_PAGES[userRole] || null;
}

// Redirect to role-specific dashboard
function redirectToRoleDashboard(role = null) {
    const targetPage = getRoleDashboard(role);
    console.log(`Redirecting to role-specific dashboard: ${targetPage}`);
    window.location.href = targetPage;
}

// Check if user should be redirected based on current page and role
function checkRoleBasedAccess() {
    const currentPage = window.location.pathname.split('/').pop();
    const userRole = localStorage.getItem('userRole'); // Don't use default fallback here
    
    // Only show suggestions if user has a defined role and is on wrong page
    if (userRole && currentPage === 'main.html') {
        const expectedPage = getRoleDashboard(userRole);
        if (expectedPage !== 'main.html') {
            showRoleSuggestion(userRole);
        }
    }
}

// Show suggestion to go to role-specific page
function showRoleSuggestion(role) {
    const roleInfo = getRoleInfo(role);
    
    // Create suggestion banner
    const banner = document.createElement('div');
    banner.id = 'role-suggestion-banner';
    banner.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, #4caf50, #45a049);
            color: white;
            padding: 1rem;
            text-align: center;
            z-index: 10000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        ">
            <div style="max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span style="font-size: 1.5rem;">${roleInfo.icon}</span>
                    <div style="text-align: left;">
                        <strong>Welcome ${roleInfo.name.split(' ')[0]}!</strong>
                        <div style="font-size: 0.9rem; opacity: 0.9;">${roleInfo.description}</div>
                    </div>
                </div>
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <button onclick="redirectToRoleDashboard('${role}')" style="
                        background: white;
                        color: #4caf50;
                        border: none;
                        padding: 0.5rem 1rem;
                        border-radius: 5px;
                        cursor: pointer;
                        font-weight: 500;
                    ">Go to ${roleInfo.name}</button>
                    <button onclick="document.getElementById('role-suggestion-banner').remove()" style="
                        background: transparent;
                        color: white;
                        border: 1px solid white;
                        padding: 0.5rem 1rem;
                        border-radius: 5px;
                        cursor: pointer;
                    ">Stay Here</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(banner);
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
        if (document.getElementById('role-suggestion-banner')) {
            document.getElementById('role-suggestion-banner').remove();
        }
    }, 10000);
}

// Initialize role-based functionality
document.addEventListener('DOMContentLoaded', function() {
    // Only check role-based access if user has been logged in for a while
    // This prevents showing suggestions immediately after login redirects
    const loginTime = localStorage.getItem('loginTime');
    const currentTime = Date.now();
    
    // Only show suggestions if user has been logged in for more than 5 seconds
    // or if no login time is recorded (direct navigation)
    if (!loginTime || (currentTime - parseInt(loginTime)) > 5000) {
        setTimeout(checkRoleBasedAccess, 1000);
    }
});