// Dashboard Logic
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    // Load user info from sessionStorage or localStorage
    const quizResult = sessionStorage.getItem('quizResult');
    const userInfo = localStorage.getItem('userInfo');
    
    if (quizResult) {
        const result = JSON.parse(quizResult);
        document.getElementById('userName').textContent = result.name || 'Student';
    } else if (userInfo) {
        const info = JSON.parse(userInfo);
        document.getElementById('userName').textContent = info.name || 'Student';
    }
    
    // Update card statuses
    updateCardStatuses();
    
    // Update progress summary
    updateProgressSummary();
}

function updateCardStatuses() {
    // Check Identity Matrix Assessment status
    const quizResult = sessionStorage.getItem('quizResult');
    const assessmentStatus = document.getElementById('assessmentStatus');
    
    if (quizResult) {
        const result = JSON.parse(quizResult);
        assessmentStatus.innerHTML = '<i class="fas fa-check-circle" style="color: #10b981;"></i><span>Completed</span>';
        assessmentStatus.style.color = '#10b981';
    } else {
        assessmentStatus.innerHTML = '<i class="fas fa-circle"></i><span>Not Started</span>';
        assessmentStatus.style.color = '#718096';
    }
    
    // Check Growth Journey status
    loadUserProgress();
    const journeyStatus = document.getElementById('journeyStatus');
    
    if (userProgress && userProgress.completedWeeks && userProgress.completedWeeks.length > 0) {
        const progress = getProgressPercentage();
        journeyStatus.innerHTML = `<i class="fas fa-spinner" style="color: #3182ce;"></i><span>In Progress (${progress}%)</span>`;
        journeyStatus.style.color = '#3182ce';
    } else {
        journeyStatus.innerHTML = '<i class="fas fa-circle"></i><span>Ready to Start</span>';
        journeyStatus.style.color = '#718096';
    }
}

function updateProgressSummary() {
    const quizResult = sessionStorage.getItem('quizResult');
    loadUserProgress();
    
    if (quizResult || (userProgress && userProgress.completedWeeks && userProgress.completedWeeks.length > 0)) {
        document.getElementById('progressSummary').style.display = 'block';
        
        // Assessment Score
        if (quizResult) {
            const result = JSON.parse(quizResult);
            document.getElementById('assessmentScore').textContent = result.totalScore || '-';
        } else {
            document.getElementById('assessmentScore').textContent = '-';
        }
        
        // Journey Progress
        if (userProgress && userProgress.completedWeeks) {
            const progress = getProgressPercentage();
            document.getElementById('journeyProgress').textContent = progress + '%';
        } else {
            document.getElementById('journeyProgress').textContent = '0%';
        }
        
        // Total Points
        if (userProgress && userProgress.totalPoints) {
            document.getElementById('totalPoints').textContent = userProgress.totalPoints;
        } else {
            document.getElementById('totalPoints').textContent = '0';
        }
        
        // Badges Earned
        if (userProgress && userProgress.badges) {
            document.getElementById('badgesEarned').textContent = userProgress.badges.length;
        } else {
            document.getElementById('badgesEarned').textContent = '0';
        }
    }
}

function startIdentityMatrix() {
    // Check if user info exists
    const userInfo = localStorage.getItem('userInfo');
    
    if (!userInfo) {
        // No user info, start from quiz (which collects info)
        window.location.href = 'quiz.html';
    } else {
        // User info exists, check if assessment already completed
        const quizResult = sessionStorage.getItem('quizResult');
        if (quizResult) {
            if (confirm('You have already completed the assessment. Would you like to view your results or retake it?')) {
                window.location.href = 'results.html';
            } else {
                // Retake
                sessionStorage.removeItem('quizResult');
                window.location.href = 'quiz.html';
            }
        } else {
            window.location.href = 'quiz.html';
        }
    }
}

function startGrowthJourney() {
    // Check if Identity Matrix is completed first
    const quizResult = sessionStorage.getItem('quizResult');
    
    if (!quizResult) {
        if (confirm('It is recommended to complete the Identity Matrix Assessment first to establish your baseline. Would you like to start the assessment now?')) {
            window.location.href = 'quiz.html';
            return;
        }
    }
    
    // Load progress
    loadUserProgress();
    
    // Initialize journey if not started
    if (!userProgress.initialized) {
        userProgress.initialized = true;
        userProgress.startDate = new Date().toISOString();
        userProgress.currentWeek = 1;
        saveUserProgress();
    }
    
    // Go to dedicated Growth Journey page
    window.location.href = 'journey.html';
}

function viewResults() {
    const quizResult = sessionStorage.getItem('quizResult');
    if (quizResult) {
        window.location.href = 'results.html';
    } else {
        alert('Please complete the Identity Matrix Assessment first.');
        startIdentityMatrix();
    }
}

function viewJourneyMap() {
    window.location.href = 'journey-map.html';
}

function viewSkillIndex() {
    window.location.href = 'skill-index.html';
}

function viewLeaderboard() {
    window.location.href = 'admin.html';
}
