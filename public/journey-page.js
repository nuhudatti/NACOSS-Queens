// Journey Page Logic
document.addEventListener('DOMContentLoaded', function() {
    initializeJourneyPage();
});

function initializeJourneyPage() {
    loadUserProgress();
    
    // Initialize journey if not started
    if (!userProgress.initialized) {
        userProgress.initialized = true;
        userProgress.startDate = new Date().toISOString();
        userProgress.currentWeek = 1;
        saveUserProgress();
    }
    
    updateJourneyPage();
}

function updateJourneyPage() {
    // Update stats
    const progress = getProgressPercentage();
    const skillIndex = calculateSkillIndex();
    
    document.getElementById('journeyProgressStat').textContent = progress + '%';
    document.getElementById('totalPointsStat').textContent = userProgress.totalPoints;
    document.getElementById('badgesEarnedStat').textContent = userProgress.badges.length;
    document.getElementById('skillIndexStat').textContent = skillIndex.percentage + '%';
    
    // Update personalized insight
    const insight = generatePersonalizedInsight();
    const insightElement = document.getElementById('insightText');
    if (insightElement) {
        insightElement.textContent = insight;
    }
    
    // Update current week
    const currentWeekData = getCurrentWeekData();
    if (currentWeekData) {
        updateCurrentWeekDisplay(currentWeekData);
    }
    
    // Update timeline
    updateTimeline();
}

function updateCurrentWeekDisplay(weekData) {
    // Week number and title
    document.getElementById('currentWeekNumber').textContent = weekData.week;
    document.getElementById('currentWeekTitle').textContent = weekData.title;
    
    // Add "View Module" button functionality
    const challengeBtn = document.getElementById('startChallengeBtn');
    if (challengeBtn && !isWeekCompleted(weekData.week)) {
        // Add module view button before challenge button
        const moduleBtn = document.createElement('button');
        moduleBtn.className = 'action-btn btn-secondary';
        moduleBtn.style.width = '100%';
        moduleBtn.style.marginBottom = '1rem';
        moduleBtn.innerHTML = '<i class="fas fa-book-open"></i> <span>View Week Module</span>';
        moduleBtn.onclick = () => window.location.href = `week-module.html?week=${weekData.week}`;
        challengeBtn.parentNode.insertBefore(moduleBtn, challengeBtn);
    }
    
    // Status badge
    const statusBadge = document.getElementById('weekStatusBadge');
    if (isWeekCompleted(weekData.week)) {
        statusBadge.textContent = 'Completed';
        statusBadge.className = 'week-status-badge status-completed';
    } else if (weekData.week === userProgress.currentWeek) {
        statusBadge.textContent = 'Current Week';
        statusBadge.className = 'week-status-badge status-progress';
    } else {
        statusBadge.textContent = 'Ready to Start';
        statusBadge.className = 'week-status-badge status-ready';
    }
    
    // Study list
    const studyList = document.getElementById('weekStudyList');
    studyList.innerHTML = weekData.study.map(item => 
        `<li><i class="fas fa-check" style="color: var(--accent-blue); margin-right: 0.5rem;"></i>${item}</li>`
    ).join('');
    
    // Movie and activity
    document.getElementById('weekMovie').textContent = weekData.movie;
    document.getElementById('weekActivity').textContent = weekData.activity;
    
    // Challenge details
    if (weekData.challenge) {
        document.getElementById('challengeTitle').textContent = weekData.challenge.title;
        document.getElementById('challengeDescription').textContent = weekData.challenge.description;
        document.getElementById('challengePoints').textContent = `+${weekData.challenge.points} Points`;
        
        // Skills tags
        const skillsContainer = document.getElementById('challengeSkills');
        if (skillsContainer && weekData.challenge.skills) {
            skillsContainer.innerHTML = weekData.challenge.skills.map(skill => 
                `<span class="skill-tag">${skill}</span>`
            ).join('');
        }
        
        // Challenge button
        const challengeBtn = document.getElementById('startChallengeBtn');
        if (isWeekCompleted(weekData.week)) {
            challengeBtn.innerHTML = '<i class="fas fa-check-circle"></i> <span>Challenge Completed</span>';
            challengeBtn.disabled = true;
            challengeBtn.style.background = '#10b981';
        } else {
            challengeBtn.innerHTML = '<i class="fas fa-play"></i> <span>Start Challenge</span>';
            challengeBtn.disabled = false;
            challengeBtn.setAttribute('data-week', weekData.week);
        }
    }
}

function updateTimeline() {
    const timelineGrid = document.getElementById('timelineGrid');
    const allWeeks = [
        ...growthFramework.month1.weeks,
        ...growthFramework.month2.weeks,
        ...growthFramework.month3.weeks
    ];
    
    timelineGrid.innerHTML = allWeeks.map(week => {
        const completed = isWeekCompleted(week.week);
        const current = week.week === userProgress.currentWeek && !completed;
        const challenge = userProgress.challenges[week.week];
        
        let statusClass = '';
        if (completed) statusClass = 'completed';
        else if (current) statusClass = 'current';
        
        const onClick = current ? `onclick="window.location.href='week-module.html?week=${week.week}'"` : '';
        
        return `
            <div class="timeline-item ${statusClass}" ${onClick} style="cursor: ${current ? 'pointer' : 'default'};">
                <div class="timeline-week">Week ${week.week}</div>
                <div class="timeline-title">${week.title}</div>
                <div style="color: var(--text-secondary); font-size: 0.9rem; margin: 0.5rem 0;">
                    ${week.challenge.title}
                </div>
                ${completed ? `
                    <div class="timeline-badge badge-earned">
                        <i class="fas fa-check"></i> ${challenge.points} pts
                    </div>
                ` : `
                    <div class="timeline-badge badge-locked">
                        ${week.challenge.points} pts
                    </div>
                `}
            </div>
        `;
    }).join('');
}

function startCurrentChallenge() {
    const currentWeekData = getCurrentWeekData();
    if (!currentWeekData) return;
    
    // Redirect to challenge submission page
    window.location.href = `challenge.html?week=${currentWeekData.week}`;
}

function viewWeekModule() {
    const currentWeekData = getCurrentWeekData();
    if (!currentWeekData) return;
    
    // Redirect to week module page
    window.location.href = `week-module.html?week=${currentWeekData.week}`;
}
