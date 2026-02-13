/**
 * Mobile Bottom Navigation Component
 * Provides consistent navigation across all mobile pages
 */

function initMobileNav() {
    // Only show on mobile devices
    if (window.innerWidth >= 1024) {
        return;
    }

    const currentPage = getCurrentPage();
    const navHTML = `
        <nav class="mobile-bottom-nav">
            <a href="dashboard.html" class="mobile-nav-item ${currentPage === 'dashboard' ? 'active' : ''}">
                <i class="fas fa-home"></i>
                <span>Home</span>
            </a>
            <a href="quiz.html" class="mobile-nav-item ${currentPage === 'quiz' ? 'active' : ''}">
                <i class="fas fa-clipboard-question"></i>
                <span>Assessment</span>
            </a>
            <a href="journey.html" class="mobile-nav-item ${currentPage === 'journey' ? 'active' : ''}">
                <i class="fas fa-rocket"></i>
                <span>Journey</span>
            </a>
            <a href="results.html" class="mobile-nav-item ${currentPage === 'results' ? 'active' : ''}">
                <i class="fas fa-chart-line"></i>
                <span>Results</span>
            </a>
        </nav>
    `;

    // Insert navigation before closing body tag
    document.body.insertAdjacentHTML('beforeend', navHTML);
}

function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    
    if (filename.includes('dashboard')) return 'dashboard';
    if (filename.includes('quiz')) return 'quiz';
    if (filename.includes('journey')) return 'journey';
    if (filename.includes('results')) return 'results';
    if (filename.includes('challenge')) return 'journey';
    if (filename.includes('week-module')) return 'journey';
    
    return 'home';
}

// Initialize on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileNav);
} else {
    initMobileNav();
}

// Re-initialize on resize (for orientation changes)
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        const existingNav = document.querySelector('.mobile-bottom-nav');
        if (existingNav) {
            existingNav.remove();
        }
        initMobileNav();
    }, 250);
});
