// NACOSS Queens – Curriculum / Learning Trail
// Visual-first, icon-driven, minimal text

const TRAIL_ICONS = {
    1: 'fa-brain',
    2: 'fa-heart-pulse',
    3: 'fa-fingerprint',
    4: 'fa-fire',
    5: 'fa-seedling',
    6: 'fa-comments',
    7: 'fa-chart-line',
    8: 'fa-shield-halved',
    9: 'fa-layer-group',
    10: 'fa-network-wired',
    11: 'fa-id-card',
    12: 'fa-compass'
};

const TRAIL_MONTHS = [
    { title: 'Month 1: Internal Clarity', weeks: [1, 2, 3, 4] },
    { title: 'Month 2: Mental Strength & Social Intelligence', weeks: [5, 6, 7, 8] },
    { title: 'Month 3: Strategic Positioning', weeks: [9, 10, 11, 12] }
];

function getTrailProgress() {
    try {
        const saved = localStorage.getItem('queensProgress');
        if (!saved) return { completedWeeks: [] };
        const p = JSON.parse(saved);
        return { completedWeeks: p.completedWeeks || [] };
    } catch (e) {
        return { completedWeeks: [] };
    }
}

function isWeekDone(weekNum) {
    const { completedWeeks } = getTrailProgress();
    return completedWeeks.includes(weekNum);
}

function getCurrentWeek() {
    try {
        const saved = localStorage.getItem('queensProgress');
        if (!saved) return 1;
        const p = JSON.parse(saved);
        return Math.min(Math.max(1, p.currentWeek || 1), 12);
    } catch (e) {
        return 1;
    }
}

function renderTrailPath() {
    const container = document.getElementById('trailPath');
    if (!container) return;
    const current = getCurrentWeek();
    const { completedWeeks } = getTrailProgress();

    let html = '';
    TRAIL_MONTHS.forEach(month => {
        html += `<div class="month-block"><div class="month-title">${month.title}</div><div class="path-grid">`;
        month.weeks.forEach(w => {
            const weekData = typeof getWeekData === 'function' ? getWeekData(w) : null;
            const title = weekData ? weekData.title : `Week ${w}`;
            const short = title.length > 28 ? title.slice(0, 26) + '…' : title;
            const done = completedWeeks.includes(w);
            const cur = w === current;
            const icon = TRAIL_ICONS[w] || 'fa-circle';
            const cls = ['path-node', done ? 'done' : '', cur ? 'current' : ''].filter(Boolean).join(' ');
            html += `<a href="#week-${w}" class="${cls}">
                <span class="week-num">${w}</span>
                <div class="icon-wrap"><i class="fas ${icon}"></i></div>
                <span class="label">${escapeHtml(short)}</span>
                <span class="sublabel">${done ? 'Done' : cur ? 'Next' : 'Week ' + w}</span>
            </a>`;
        });
        html += '</div></div>';
    });
    container.innerHTML = html;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function renderWeekPage() {
    const params = new URLSearchParams(window.location.search);
    const w = Math.min(12, Math.max(1, parseInt(params.get('w'), 10) || 1));
    const weekData = typeof getWeekData === 'function' ? getWeekData(w) : null;
    if (!weekData) {
        document.body.innerHTML = '<div class="back-bar"><a href="index.html"><i class="fas fa-arrow-left"></i> Trail</a></div><div class="week-hero"><p>Week not found.</p></div>';
        return;
    }

    const icon = TRAIL_ICONS[w] || 'fa-circle';
    const flowSteps = [
        { icon: 'fa-book-open', label: 'Study' },
        { icon: 'fa-film', label: 'Watch' },
        { icon: 'fa-tasks', label: 'Activity' },
        { icon: 'fa-lightbulb', label: 'Reflect' },
        { icon: 'fa-star', label: 'Challenge' }
    ];
    const flowHtml = flowSteps.map((s, i) =>
        (i ? '<span class="flow-arrow"><i class="fas fa-chevron-right"></i></span>' : '') +
        `<div class="flow-step"><i class="fas ${s.icon}"></i><span>${s.label}</span></div>`
    ).join('');

    const studyItems = (weekData.study || []).slice(0, 4);
    const keyItems = [
        { icon: 'fa-book', text: studyItems[0] || 'Study materials' },
        { icon: 'fa-film', text: weekData.movie || 'Movie' },
        { icon: 'fa-pen', text: (weekData.activity || '').slice(0, 40) + (weekData.activity && weekData.activity.length > 40 ? '…' : '') },
        { icon: 'fa-trophy', text: weekData.badge || 'Badge' }
    ];

    const keyGridHtml = keyItems.map(k => `
        <div class="key-item">
            <div class="key-icon"><i class="fas ${k.icon}"></i></div>
            <div class="key-text">${escapeHtml(k.text)}</div>
        </div>
    `).join('');

    const hasVideo = weekData.explainerVideoUrl && weekData.explainerVideoUrl.trim();
    const safeUrl = hasVideo ? weekData.explainerVideoUrl.replace(/"/g, '&quot;') : '';
    const hasPoster = weekData.explainerPosterUrl && weekData.explainerPosterUrl.trim();
    const safePosterUrl = hasPoster ? weekData.explainerPosterUrl.replace(/"/g, '&quot;') : '';
    const videoHtml = hasVideo
        ? `
            <section class="trail-video-section">
                <div class="video-header">
                    <i class="fas fa-crown"></i>
                    <h3>Miss Jennifer Explains</h3>
                </div>
                <div class="trail-video-wrapper">
                    <video controls preload="metadata" playsinline ${safePosterUrl ? `poster="${safePosterUrl}"` : ''}>
                        <source src="${safeUrl}" type="video/mp4">
                    </video>
                </div>
                <div class="mj-explains-footer">Miss Jennifer Ufedo Sunday – Program Director</div>
            </section>
        `
        : `
            <section class="trail-video-section mj-explains-placeholder">
                <div class="video-header">
                    <i class="fas fa-crown"></i>
                    <h3>Miss Jennifer Explains</h3>
                </div>
                <div class="mj-explains-placeholder-inner">
                    <div class="mj-explains-placeholder-icon"><i class="fas fa-video"></i></div>
                    <p>Add your Cloudinary video in <code>growth-journey.js</code> → <code>EXPLAINER_VIDEO_URLS[${w}]</code></p>
                    <p class="mj-explains-placeholder-hint">Optional poster image: <code>EXPLAINER_VIDEO_POSTERS[${w}]</code></p>
                </div>
                <div class="mj-explains-footer">Video will appear here when URL is set</div>
            </section>
        `;

    const takeaway = weekData.emotionalHook || weekData.coreIdea || '';

    document.getElementById('weekBadge').textContent = 'Week ' + w;
    document.getElementById('weekIcon').className = 'fas ' + icon;
    document.getElementById('weekTitle').textContent = weekData.title;
    document.getElementById('weekOneLiner').textContent = weekData.coreIdea || '';
    document.getElementById('flowDiagram').innerHTML = flowHtml;
    document.getElementById('keyGrid').innerHTML = keyGridHtml;
    document.getElementById('videoBlock').innerHTML = videoHtml;
    document.getElementById('takeawayText').textContent = takeaway;
    document.getElementById('doChallenge').href = `../challenge.html?week=${w}`;
    document.getElementById('backToTrail').href = 'index.html';
    document.getElementById('prevWeek').href = w > 1 ? `week.html?w=${w - 1}` : '#';
    document.getElementById('nextWeek').href = w < 12 ? `week.html?w=${w + 1}` : '#';
    document.getElementById('prevWeek').style.opacity = w > 1 ? '1' : '0.4';
    document.getElementById('nextWeek').style.opacity = w < 12 ? '1' : '0.4';
}

function renderFullCurriculumContent() {
    const container = document.getElementById('fullCurriculumContent');
    if (!container || typeof getWeekData !== 'function') return;

    let html = '';
    for (let w = 1; w <= 12; w++) {
        const weekData = getWeekData(w);
        if (!weekData) continue;

        const icon = TRAIL_ICONS[w] || 'fa-circle';
        const studyList = (weekData.study || []).map(s => `<li>${escapeHtml(s)}</li>`).join('');
        const challengeTitle = weekData.challenge ? weekData.challenge.title : 'Challenge';
        const challengePoints = weekData.challenge ? weekData.challenge.points : 0;
        const takeaway = weekData.emotionalHook || weekData.coreIdea || '';
        const hasVideo = weekData.explainerVideoUrl && weekData.explainerVideoUrl.trim();
        const safeVideoUrl = hasVideo ? weekData.explainerVideoUrl.replace(/"/g, '&quot;') : '';
        const hasPoster = weekData.explainerPosterUrl && weekData.explainerPosterUrl.trim();
        const safePosterUrl = hasPoster ? weekData.explainerPosterUrl.replace(/"/g, '&quot;') : '';

        const videoSectionHtml = hasVideo
            ? `
                <div class="mj-explains-block">
                    <div class="mj-explains-header">
                        <span class="mj-explains-badge"><i class="fas fa-crown"></i> Miss Jennifer Explains</span>
                        <span class="mj-explains-week">Week ${w}</span>
                    </div>
                    <div class="mj-explains-video-wrap">
                        <video class="mj-explains-video" controls preload="metadata" playsinline ${safePosterUrl ? `poster="${safePosterUrl}"` : ''}>
                            <source src="${safeVideoUrl}" type="video/mp4">
                        </video>
                    </div>
                    <div class="mj-explains-footer">Miss Jennifer Ufedo Sunday – Program Director</div>
                </div>
            `
            : `
                <div class="mj-explains-block mj-explains-placeholder">
                    <div class="mj-explains-header">
                        <span class="mj-explains-badge"><i class="fas fa-crown"></i> Miss Jennifer Explains</span>
                        <span class="mj-explains-week">Week ${w}</span>
                    </div>
                    <div class="mj-explains-placeholder-inner">
                        <div class="mj-explains-placeholder-icon"><i class="fas fa-video"></i></div>
                        <p>Add your Cloudinary video URL in <code>growth-journey.js</code> → <code>EXPLAINER_VIDEO_URLS[${w}]</code></p>
                        <p class="mj-explains-placeholder-hint">Optional: add a poster image in <code>EXPLAINER_VIDEO_POSTERS[${w}]</code></p>
                    </div>
                    <div class="mj-explains-footer">Video section – paste your link to see it here</div>
                </div>
            `;

        html += `
            <article class="week-full-block" id="week-${w}">
                <div class="week-full-header">
                    <span class="week-full-badge">Week ${w}</span>
                    <div class="week-full-icon"><i class="fas ${icon}"></i></div>
                    <h3 class="week-full-title">${escapeHtml(weekData.title)}</h3>
                    <p class="week-full-core">${escapeHtml(weekData.coreIdea || '')}</p>
                </div>
                ${videoSectionHtml}
                <div class="week-full-flow">
                    <span class="flow-step"><i class="fas fa-book-open"></i> Study</span>
                    <span class="flow-arrow">→</span>
                    <span class="flow-step"><i class="fas fa-film"></i> Watch</span>
                    <span class="flow-arrow">→</span>
                    <span class="flow-step"><i class="fas fa-tasks"></i> Activity</span>
                    <span class="flow-arrow">→</span>
                    <span class="flow-step"><i class="fas fa-lightbulb"></i> Reflect</span>
                    <span class="flow-arrow">→</span>
                    <span class="flow-step"><i class="fas fa-star"></i> Challenge</span>
                </div>
                <div class="week-full-details">
                    <div class="week-full-col">
                        <h4><i class="fas fa-book-open"></i> Study</h4>
                        <ul>${studyList || '<li>See full module for list</li>'}</ul>
                    </div>
                    <div class="week-full-col">
                        <h4><i class="fas fa-film"></i> Movie</h4>
                        <p><strong>${escapeHtml(weekData.movie || '—')}</strong></p>
                        <p class="muted">${escapeHtml(weekData.movieReason || '')}</p>
                    </div>
                    <div class="week-full-col">
                        <h4><i class="fas fa-tasks"></i> Activity</h4>
                        <p>${escapeHtml(weekData.activity || '')}</p>
                    </div>
                    <div class="week-full-col">
                        <h4><i class="fas fa-lightbulb"></i> Reflect</h4>
                        <p>${escapeHtml(weekData.reflectionPrompt || '')}</p>
                    </div>
                </div>
                <div class="week-full-challenge">
                    <h4><i class="fas fa-star"></i> Challenge</h4>
                    <p><strong>${escapeHtml(challengeTitle)}</strong> <span class="points">+${challengePoints} pts</span></p>
                    <p class="muted">${weekData.challenge ? escapeHtml(weekData.challenge.description || '') : ''}</p>
                    <a href="../challenge.html?week=${w}" class="btn btn-primary" style="margin-top: 0.75rem; display: inline-flex;">Do this challenge</a>
                </div>
                <div class="week-full-takeaway">
                    <strong>Takeaway</strong> ${escapeHtml(takeaway)}
                </div>
                <div class="week-full-actions">
                    <a href="week.html?w=${w}" class="btn btn-secondary" style="font-size: 0.9rem;">Open week page</a>
                    <a href="../week-module.html?week=${w}" class="btn btn-secondary" style="font-size: 0.9rem;">Full module</a>
                </div>
            </article>
        `;
    }
    container.innerHTML = html;
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (document.getElementById('trailPath')) renderTrailPath();
        if (document.getElementById('fullCurriculumContent')) renderFullCurriculumContent();
        if (document.getElementById('weekTitle')) renderWeekPage();
    });
} else {
    if (document.getElementById('trailPath')) renderTrailPath();
    if (document.getElementById('fullCurriculumContent')) renderFullCurriculumContent();
    if (document.getElementById('weekTitle')) renderWeekPage();
}
