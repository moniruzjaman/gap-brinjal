// Local-first training mode. No email login or cloud account is required.
let currentUser = { id: 'local-training-user', email: 'This device' };

const authModal = document.getElementById('auth-modal');
const authBtn = document.getElementById('auth-btn');
const authBtnText = document.getElementById('auth-btn-text');

function updateUIForAuth() {
    if (authBtn) {
        authBtn.disabled = true;
        authBtn.setAttribute('aria-label', 'Offline training mode');
        authBtn.innerHTML = '<i data-lucide="wifi-off"></i><span id="auth-btn-text">Offline mode</span>';
    }
    const userMeta = document.getElementById('user-meta');
    if (userMeta) {
        userMeta.innerHTML = '<div class="badge">Progress saved on this device</div>';
    }
    if (authModal) authModal.classList.remove('active');
    if (window.lucide) lucide.createIcons();
}

async function initAuth() {
    updateUIForAuth();
    try {
        completedLessons = await db.getCompletedLessons();
        farmRecords = await db.getFarmRecords();
        updateDashboardStats();
        updateProgressBar();
        renderModules();
        renderLogs();
    } catch (error) {
        console.error('Could not restore local training data:', error);
    }
}

document.addEventListener('DOMContentLoaded', initAuth);
