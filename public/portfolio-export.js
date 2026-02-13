// Portfolio Export System
function generatePortfolio() {
    loadUserProgress();
    const quizResult = JSON.parse(sessionStorage.getItem('quizResult') || '{}');
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
    
    const userName = userInfo.name || quizResult.name || 'Student';
    const progress = getProgressPercentage();
    const skillIndex = calculateSkillIndex();
    
    // Generate portfolio HTML
    const portfolioHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portfolio - ${userName}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: #f7fafc;
            padding: 2rem;
            color: #1a202c;
            line-height: 1.6;
        }
        .portfolio-container {
            max-width: 1000px;
            margin: 0 auto;
            background: white;
            padding: 3rem;
            box-shadow: 0 10px 40px rgba(0,0,0,0.1);
        }
        .header {
            text-align: center;
            margin-bottom: 3rem;
            padding-bottom: 2rem;
            border-bottom: 3px solid #3182ce;
        }
        .header h1 {
            font-size: 3rem;
            color: #1e3a5f;
            margin-bottom: 0.5rem;
        }
        .header p {
            font-size: 1.2rem;
            color: #718096;
        }
        .section {
            margin-bottom: 3rem;
        }
        .section h2 {
            font-size: 2rem;
            color: #1e3a5f;
            margin-bottom: 1.5rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid #e2e8f0;
        }
        .badge-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-top: 1rem;
        }
        .badge-item {
            background: #f7fafc;
            padding: 1rem;
            border-radius: 8px;
            text-align: center;
            border: 2px solid #d4af37;
        }
        .project-item {
            background: #f7fafc;
            padding: 1.5rem;
            border-radius: 8px;
            margin-bottom: 1rem;
            border-left: 4px solid #3182ce;
        }
        .project-item h3 {
            color: #1e3a5f;
            margin-bottom: 0.5rem;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 1rem;
            margin-top: 1rem;
        }
        .stat-box {
            background: linear-gradient(135deg, #3182ce 0%, #2c5282 100%);
            color: white;
            padding: 1.5rem;
            border-radius: 8px;
            text-align: center;
        }
        .stat-value {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
        }
        @media print {
            body { padding: 0; }
            .portfolio-container { box-shadow: none; }
        }
    </style>
</head>
<body>
    <div class="portfolio-container">
        <div class="header">
            <h1>${userName}'s Growth Portfolio</h1>
            <p>NACOSS Queens 12-Week Transformation Journey</p>
            <p style="margin-top: 1rem; font-size: 0.9rem;">Generated: ${new Date().toLocaleDateString()}</p>
        </div>
        
        <div class="section">
            <h2>Identity Matrix Assessment</h2>
            <div class="stats-grid">
                <div class="stat-box">
                    <div class="stat-value">${quizResult.totalScore || '-'}</div>
                    <div>Assessment Score</div>
                </div>
                <div class="stat-box">
                    <div class="stat-value">${quizResult.queenType || '-'}</div>
                    <div>Identity Type</div>
                </div>
            </div>
        </div>
        
        <div class="section">
            <h2>Growth Journey Progress</h2>
            <div class="stats-grid">
                <div class="stat-box">
                    <div class="stat-value">${progress}%</div>
                    <div>Progress</div>
                </div>
                <div class="stat-box">
                    <div class="stat-value">${userProgress.totalPoints}</div>
                    <div>Total Points</div>
                </div>
                <div class="stat-box">
                    <div class="stat-value">${userProgress.badges.length}</div>
                    <div>Badges</div>
                </div>
                <div class="stat-box">
                    <div class="stat-value">${skillIndex.percentage}%</div>
                    <div>Skill Index</div>
                </div>
            </div>
        </div>
        
        <div class="section">
            <h2>Badges Earned</h2>
            <div class="badge-grid">
                ${userProgress.badges.map(badge => `
                    <div class="badge-item">
                        <strong>${badge}</strong>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="section">
            <h2>Projects Completed</h2>
            ${userProgress.portfolio.projects.length > 0 ? 
                userProgress.portfolio.projects.map(project => `
                    <div class="project-item">
                        <h3>Week ${project.week}: ${project.title}</h3>
                        <p><strong>Skills:</strong> ${project.skills.join(', ')}</p>
                        <p><strong>Link:</strong> <a href="${project.link}" target="_blank">${project.link}</a></p>
                        <p><strong>Completed:</strong> ${new Date(project.completedAt).toLocaleDateString()}</p>
                    </div>
                `).join('') :
                '<p style="color: #718096;">No projects completed yet.</p>'
            }
        </div>
        
        <div class="section">
            <h2>Skill Index Breakdown</h2>
            <div style="background: #f7fafc; padding: 2rem; border-radius: 8px;">
                <p><strong>Discipline Score:</strong> ${skillIndex.discipline}/300</p>
                <p><strong>Skill Score:</strong> ${skillIndex.skill}/400</p>
                <p><strong>Consistency Score:</strong> ${skillIndex.consistency}/300</p>
                <p><strong>Confidence Score:</strong> ${skillIndex.confidence}/200</p>
            </div>
        </div>
    </div>
</body>
</html>
    `;
    
    // Create blob and download
    const blob = new Blob([portfolioHTML], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${userName.replace(/\s+/g, '-')}-Portfolio.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Generate Report Card
function generateReportCard() {
    loadUserProgress();
    const quizResult = JSON.parse(sessionStorage.getItem('quizResult') || '{}');
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
    
    const userName = userInfo.name || quizResult.name || 'Student';
    const progress = getProgressPercentage();
    const skillIndex = calculateSkillIndex();
    const insight = generatePersonalizedInsight();
    
    const reportCardHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Report Card - ${userName}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Inter', sans-serif;
            background: linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%);
            padding: 2rem;
            color: #1a202c;
        }
        .report-card {
            max-width: 900px;
            margin: 0 auto;
            background: white;
            padding: 4rem;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            border-radius: 20px;
        }
        .card-header {
            text-align: center;
            margin-bottom: 3rem;
            padding-bottom: 2rem;
            border-bottom: 3px solid #d4af37;
        }
        .card-header h1 {
            font-size: 3rem;
            color: #1e3a5f;
            margin-bottom: 0.5rem;
        }
        .student-name {
            font-size: 2rem;
            color: #3182ce;
            font-weight: 600;
        }
        .insight-box {
            background: linear-gradient(135deg, rgba(49, 130, 206, 0.1) 0%, rgba(30, 58, 95, 0.1) 100%);
            padding: 2rem;
            border-radius: 12px;
            border-left: 4px solid #3182ce;
            margin: 2rem 0;
            font-size: 1.2rem;
            font-style: italic;
            color: #2d3748;
        }
        .grades-section {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
            margin: 2rem 0;
        }
        .grade-card {
            background: #f7fafc;
            padding: 1.5rem;
            border-radius: 12px;
            border-top: 4px solid #3182ce;
        }
        .grade-value {
            font-size: 3rem;
            font-weight: 700;
            color: #3182ce;
        }
        @media print {
            body { background: white; padding: 0; }
        }
    </style>
</head>
<body>
    <div class="report-card">
        <div class="card-header">
            <h1>NACOSS Queens</h1>
            <div class="student-name">${userName}</div>
            <p style="margin-top: 1rem; color: #718096;">12-Week Growth Journey Report Card</p>
            <p style="margin-top: 0.5rem; font-size: 0.9rem;">${new Date().toLocaleDateString()}</p>
        </div>
        
        <div class="insight-box">
            "${insight}"
        </div>
        
        <div class="grades-section">
            <div class="grade-card">
                <div style="font-weight: 600; margin-bottom: 0.5rem;">Overall Progress</div>
                <div class="grade-value">${progress}%</div>
            </div>
            <div class="grade-card">
                <div style="font-weight: 600; margin-bottom: 0.5rem;">Total Points</div>
                <div class="grade-value">${userProgress.totalPoints}</div>
            </div>
            <div class="grade-card">
                <div style="font-weight: 600; margin-bottom: 0.5rem;">Badges Earned</div>
                <div class="grade-value">${userProgress.badges.length}/12</div>
            </div>
            <div class="grade-card">
                <div style="font-weight: 600; margin-bottom: 0.5rem;">Skill Index</div>
                <div class="grade-value">${skillIndex.percentage}%</div>
            </div>
        </div>
        
        <div style="margin-top: 3rem;">
            <h2 style="color: #1e3a5f; margin-bottom: 1rem;">Badges Earned</h2>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                ${userProgress.badges.map(badge => `
                    <span style="background: #d4af37; color: #1a202c; padding: 0.5rem 1rem; border-radius: 20px; font-weight: 600;">
                        ${badge}
                    </span>
                `).join('')}
            </div>
        </div>
    </div>
</body>
</html>
    `;
    
    const blob = new Blob([reportCardHTML], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${userName.replace(/\s+/g, '-')}-ReportCard.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}
