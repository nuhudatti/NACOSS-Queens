// Week Module Logic
let currentWeekData = null;
let focusTimer = null;
let focusStartTime = null;
let focusElapsed = 0;

document.addEventListener('DOMContentLoaded', function() {
    initializeWeekModule();
});

function initializeWeekModule() {
    // Get week number from URL
    const urlParams = new URLSearchParams(window.location.search);
    const weekNumber = parseInt(urlParams.get('week')) || 1;
    
    loadUserProgress();
    currentWeekData = getWeekData(weekNumber);
    
    if (!currentWeekData) {
        alert('Week data not found. Redirecting...');
        window.location.href = 'journey.html';
        return;
    }
    
    displayWeekModule(currentWeekData);
    loadSavedReflection(weekNumber);
    loadFocusHistory(weekNumber);
}

function displayWeekModule(weekData) {
    // Hero section
    document.getElementById('weekBadge').textContent = `Week ${weekData.week}`;
    document.getElementById('moduleTitle').textContent = weekData.title;
    document.getElementById('coreIdea').textContent = weekData.coreIdea;
    document.getElementById('moduleSubtitle').textContent = `${weekData.title} - Your Growth Journey`;
    
    // Emotional hook
    document.getElementById('emotionalHook').textContent = weekData.emotionalHook;

    // Miss Jennifer Explainer Video (Cloudinary)
    const videoSection = document.getElementById('missJenniferVideoSection');
    if (videoSection && typeof getMissJenniferVideoSectionHTML === 'function') {
        videoSection.innerHTML = getMissJenniferVideoSectionHTML(weekData);
    }

    // Study list
    const studyList = document.getElementById('studyList');
    studyList.innerHTML = weekData.study.map(item => 
        `<li><i class="fas fa-check-circle" style="color: var(--accent-blue); margin-right: 0.75rem;"></i>${item}</li>`
    ).join('');
    
    // Movie
    document.getElementById('movieTitle').textContent = weekData.movie;
    document.getElementById('movieReason').textContent = weekData.movieReason;
    
    // Activity
    document.getElementById('activityText').textContent = weekData.activity;
    
    // Reflection prompt
    document.getElementById('reflectionPrompt').textContent = weekData.reflectionPrompt;
    
    // Challenge
    if (weekData.challenge) {
        document.getElementById('challengeTitleLarge').textContent = weekData.challenge.title;
        document.getElementById('challengeDescriptionLarge').textContent = weekData.challenge.description;
        document.getElementById('challengePointsValue').textContent = weekData.challenge.points;
        document.getElementById('challengeInspiration').textContent = `"${weekData.challenge.inspiration}"`;
        
        const skillsContainer = document.getElementById('challengeSkillsLarge');
        if (skillsContainer && weekData.challenge.skills) {
            skillsContainer.innerHTML = weekData.challenge.skills.map(skill => 
                `<span class="skill-tag">${skill}</span>`
            ).join('');
        }
    }
}

function saveReflectionEntry() {
    if (!currentWeekData) return;
    
    const reflectionText = document.getElementById('reflectionText').value.trim();
    
    if (!reflectionText) {
        alert('Please write your reflection before saving.');
        return;
    }
    
    saveReflection(currentWeekData.week, reflectionText);
    
    // Show success message
    const btn = event.target;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> <span>Saved!</span>';
    btn.style.background = '#10b981';
    
    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
    }, 2000);
}

function loadSavedReflection(weekNumber) {
    const reflection = getReflection(weekNumber);
    if (reflection) {
        document.getElementById('reflectionText').value = reflection.text;
    }
}

// Focus Timer Functions
function startFocusTimer() {
    if (focusTimer) return;
    
    focusStartTime = Date.now() - focusElapsed;
    focusTimer = setInterval(updateTimer, 1000);
    
    // Disable start button
    event.target.disabled = true;
    event.target.style.opacity = '0.5';
}

function stopFocusTimer() {
    if (!focusTimer) return;
    
    clearInterval(focusTimer);
    focusTimer = null;
    
    // Save focus session
    if (focusElapsed > 0 && currentWeekData) {
        const minutes = Math.floor(focusElapsed / 60);
        trackFocusSession(currentWeekData.week, minutes, 'Module Study');
        loadFocusHistory(currentWeekData.week);
    }
    
    // Enable start button
    document.querySelector('.timer-btn.start').disabled = false;
    document.querySelector('.timer-btn.start').style.opacity = '1';
}

function resetFocusTimer() {
    stopFocusTimer();
    focusElapsed = 0;
    updateTimerDisplay();
}

function updateTimer() {
    focusElapsed = Date.now() - focusStartTime;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const hours = Math.floor(focusElapsed / 3600000);
    const minutes = Math.floor((focusElapsed % 3600000) / 60000);
    const seconds = Math.floor((focusElapsed % 60000) / 1000);
    
    const display = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.getElementById('timerDisplay').textContent = display;
}

function loadFocusHistory(weekNumber) {
    const sessions = userProgress.focusSessions.filter(s => s.week === weekNumber);
    const container = document.getElementById('focusHistory');
    
    if (sessions.length === 0) {
        container.innerHTML = '<p style="color: var(--text-light); text-align: center;">No focus sessions recorded yet.</p>';
        return;
    }
    
    const totalMinutes = sessions.reduce((sum, s) => sum + s.duration, 0);
    const totalHours = Math.floor(totalMinutes / 60);
    const remainingMinutes = totalMinutes % 60;
    
    container.innerHTML = `
        <div style="background: var(--bg-light); padding: 1.5rem; border-radius: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                <div>
                    <strong style="color: var(--primary-navy);">Total Focus Time</strong>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--accent-blue); margin-top: 0.5rem;">
                        ${totalHours}h ${remainingMinutes}m
                    </div>
                </div>
                <div>
                    <strong style="color: var(--primary-navy);">Sessions</strong>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--accent-blue); margin-top: 0.5rem;">
                        ${sessions.length}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function startChallengeFromModule() {
    if (!currentWeekData) return;
    window.location.href = `challenge.html?week=${currentWeekData.week}`;
}
