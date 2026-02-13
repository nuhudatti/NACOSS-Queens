// Display Results
document.addEventListener('DOMContentLoaded', function() {
    const resultData = JSON.parse(sessionStorage.getItem('quizResult'));
    
    if (!resultData) {
        // Redirect to quiz if no result found
        window.location.href = 'quiz.html';
        return;
    }
    
    // Display user name
    document.getElementById('userName').textContent = resultData.name;
    
    // Display score
    document.getElementById('userScore').textContent = resultData.totalScore;
    
    // Display queen type
    const queenTypeData = determineQueenType(resultData.totalScore);
    document.getElementById('queenType').textContent = queenTypeData.type;
    document.getElementById('resultDescription').textContent = queenTypeData.description;
    
    // Update icon based on queen type
    const iconMap = {
        'The Focused Architect': 'fa-building',
        'The Rising Leader': 'fa-star',
        'The Strategic Queen': 'fa-chess',
        'The Emotional Guardian': 'fa-shield-alt',
        'The Silent Builder': 'fa-seedling'
    };
    
    const iconClass = iconMap[queenTypeData.type] || 'fa-award';
    const resultIcon = document.getElementById('resultIcon');
    resultIcon.innerHTML = `<i class="fas ${iconClass}"></i>`;
    
    // Initialize Growth Journey
    initializeGrowthJourney(resultData);
});

// Initialize Growth Journey
function initializeGrowthJourney(resultData) {
    // Load user progress
    loadUserProgress();
    
    // Initialize with Identity Matrix score
    if (!userProgress.initialized) {
        userProgress.initialized = true;
        userProgress.identityScore = resultData.totalScore;
        userProgress.identityType = resultData.queenType;
        userProgress.startDate = new Date().toISOString();
        userProgress.currentWeek = 1;
        saveUserProgress();
    }
    
    // Don't show growth journey section on results page
    // It has its own dedicated page (journey.html)
}

// Start Growth Journey
function startGrowthJourney() {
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

// Update Growth Journey Display
function updateGrowthJourneyDisplay() {
    const progress = getProgressPercentage();
    const skillIndex = calculateSkillIndex();
    const currentWeekData = getCurrentWeekData();
    
    // Update stats
    document.getElementById('progressPercentage').textContent = progress + '%';
    document.getElementById('totalPoints').textContent = userProgress.totalPoints;
    document.getElementById('badgesCount').textContent = userProgress.badges.length;
    document.getElementById('skillIndexScore').textContent = skillIndex.percentage + '%';
    
    // Update current week
    if (currentWeekData) {
        document.getElementById('currentWeekNumber').textContent = currentWeekData.week;
        document.getElementById('currentWeekTitle').textContent = currentWeekData.title;
        document.getElementById('currentWeekDescription').textContent = 
            `This week focuses on ${currentWeekData.title.toLowerCase()}. Complete the challenge to earn points and badges.`;
        
        document.getElementById('weekStudy').textContent = currentWeekData.study.join(', ');
        document.getElementById('weekMovie').textContent = currentWeekData.movie;
        document.getElementById('weekActivity').textContent = currentWeekData.activity;
        
        // Update challenge card
        if (currentWeekData.challenge) {
            document.getElementById('challengeTitle').textContent = currentWeekData.challenge.title;
            document.getElementById('challengeDescription').textContent = currentWeekData.challenge.description;
            document.getElementById('challengePoints').textContent = `+${currentWeekData.challenge.points} Points`;
            
            // Skills badges
            const skillsContainer = document.getElementById('challengeSkills');
            if (skillsContainer && currentWeekData.challenge.skills) {
                skillsContainer.innerHTML = currentWeekData.challenge.skills.map(skill => 
                    `<span class="skill-badge">${skill}</span>`
                ).join('');
            }
        }
        
        // Update week status
        const weekStatus = document.getElementById('weekStatus');
        if (isWeekCompleted(currentWeekData.week)) {
            weekStatus.textContent = 'Completed';
            weekStatus.className = 'week-status completed';
            document.getElementById('startChallengeBtn').innerHTML = '<i class="fas fa-check"></i> <span>Challenge Completed</span>';
            document.getElementById('startChallengeBtn').disabled = true;
        } else {
            weekStatus.textContent = 'Ready to Start';
            weekStatus.className = 'week-status ready';
        }
    }
    
    // Update badges
    updateBadgesDisplay();
}

// Update Badges Display
function updateBadgesDisplay() {
    const badgesGrid = document.getElementById('badgesGrid');
    const allWeeks = [
        ...growthFramework.month1.weeks,
        ...growthFramework.month2.weeks,
        ...growthFramework.month3.weeks
    ];
    
    badgesGrid.innerHTML = allWeeks.map(week => {
        const earned = userProgress.badges.includes(week.badge);
        return `
            <div class="badge-item ${earned ? 'earned' : 'locked'}">
                <div class="badge-icon">
                    <i class="fas ${earned ? 'fa-trophy' : 'fa-lock'}"></i>
                </div>
                <div class="badge-name">${week.badge}</div>
                <div class="badge-week">Week ${week.week}</div>
            </div>
        `;
    }).join('');
}

// Start Week Challenge
function startWeekChallenge() {
    const currentWeekData = getCurrentWeekData();
    if (!currentWeekData) return;
    
    // Redirect to challenge submission page
    window.location.href = `challenge.html?week=${currentWeekData.week}`;
}

// View Full Journey
function viewFullJourney() {
    window.location.href = 'journey.html';
}

// View Skill Index
function viewSkillIndex() {
    window.location.href = 'skill-index.html';
}

// Share Result
function shareResult() {
    const resultData = JSON.parse(sessionStorage.getItem('quizResult'));
    const queenTypeData = determineQueenType(resultData.totalScore);
    
    const shareText = `Identity Matrix Assessment Results\n\n` +
                     `Name: ${resultData.name}\n` +
                     `Score: ${resultData.totalScore}\n` +
                     `Identity Type: ${queenTypeData.type}\n\n` +
                     `${queenTypeData.description}\n\n` +
                     `Take the Identity Matrix Assessment at NACOSS Queens!`;
    
    if (navigator.share) {
        navigator.share({
            title: 'My Identity Matrix Results',
            text: shareText,
            url: window.location.href
        }).catch(err => {
            console.log('Error sharing:', err);
            copyToClipboard(shareText);
        });
    } else {
        copyToClipboard(shareText);
    }
}

// Copy to Clipboard
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Results copied to clipboard! You can now share them.');
        }).catch(err => {
            console.error('Failed to copy:', err);
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

// Fallback Copy Method
function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    try {
        document.execCommand('copy');
        alert('Results copied to clipboard!');
    } catch (err) {
        alert('Please manually copy your results.');
    }
    document.body.removeChild(textArea);
}

// View Leaderboard
function viewLeaderboard() {
    window.location.href = 'admin.html';
}

// Back to Dashboard
function backToDashboard() {
    window.location.href = 'dashboard.html';
}

// Retake Quiz
function retakeQuiz() {
    if (confirm('Are you sure you want to retake the assessment? Your current result will be lost.')) {
        sessionStorage.removeItem('quizResult');
        window.location.href = 'quiz.html';
    }
}
