// Challenge Submission System
let currentChallengeData = null;

// Initialize Challenge Submission
function initializeChallengeSubmission(weekNumber) {
    const weekData = getWeekData(weekNumber);
    if (!weekData) {
        alert('Challenge data not found. Redirecting to dashboard...');
        window.location.href = 'dashboard.html';
        return;
    }
    
    currentChallengeData = weekData;
    loadUserProgress();
    
    // Check if already completed
    if (isWeekCompleted(weekNumber)) {
        showChallengeCompleted(weekData);
    } else {
        showChallengeForm(weekData);
    }
}

// Show Challenge Form
function showChallengeForm(weekData) {
    const container = document.getElementById('challengeContainer');
    if (!container) return;
    
    const videoSectionHTML = (typeof getMissJenniferVideoSectionHTML === 'function')
        ? getMissJenniferVideoSectionHTML(weekData)
        : '';

    container.innerHTML = `
        <div class="challenge-header-section">
            <div class="challenge-badge">Week ${weekData.week}</div>
            <h1 class="challenge-title">${weekData.challenge.title}</h1>
            <p class="challenge-theme">Theme: ${weekData.title}</p>
        </div>
        ${videoSectionHTML}
        <div class="challenge-info-card">
            <div class="info-grid">
                <div class="info-item">
                    <i class="fas fa-star"></i>
                    <div>
                        <strong>Points</strong>
                        <p>${weekData.challenge.points} points</p>
                    </div>
                </div>
                <div class="info-item">
                    <i class="fas fa-trophy"></i>
                    <div>
                        <strong>Badge</strong>
                        <p>${weekData.badge}</p>
                    </div>
                </div>
                <div class="info-item">
                    <i class="fas fa-heart"></i>
                    <div>
                        <strong>Skills</strong>
                        <p>${weekData.challenge.skills.join(', ')}</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="challenge-description-card">
            <h3><i class="fas fa-info-circle"></i> Challenge Description</h3>
            <p style="font-size: 1.1rem; line-height: 1.8; margin-bottom: 1rem;">${weekData.challenge.description}</p>
            <div style="background: linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%); padding: 1.5rem; border-radius: 12px; border-left: 4px solid var(--accent-gold); margin-top: 1rem;">
                <p style="font-style: italic; color: var(--text-primary); font-size: 1.05rem;">
                    <i class="fas fa-lightbulb" style="color: var(--accent-gold); margin-right: 0.5rem;"></i>
                    "${weekData.challenge.inspiration}"
                </p>
            </div>
            ${weekData.challenge.submissionGuide ? `
            <div style="background: rgba(49, 130, 206, 0.1); padding: 1.5rem; border-radius: 12px; border-left: 4px solid var(--accent-blue); margin-top: 1rem;">
                <h4 style="color: var(--primary-navy); margin-bottom: 0.75rem;"><i class="fas fa-question-circle"></i> How do I do this?</h4>
                <p style="color: var(--text-secondary); line-height: 1.8;">${weekData.challenge.submissionGuide}</p>
            </div>
            ` : ''}
        </div>
        
        <div class="challenge-instructions-card">
            <h3><i class="fas fa-list-check"></i> Your Journey This Week</h3>
            <ol class="instructions-list">
                <li><strong>Study:</strong> ${weekData.study.join(', ')}</li>
                <li><strong>Watch:</strong> ${weekData.movie} - ${weekData.movieReason}</li>
                <li><strong>Activity:</strong> ${weekData.activity}</li>
                <li><strong>Reflect:</strong> ${weekData.reflectionPrompt}</li>
                <li><strong>Experience:</strong> ${weekData.challenge.title}</li>
                <li><strong>Submit:</strong> Share your experience and earn ${weekData.challenge.points} points</li>
            </ol>
            <div style="background: rgba(49, 130, 206, 0.1); padding: 1rem; border-radius: 8px; margin-top: 1rem; border-left: 3px solid var(--accent-blue);">
                <p style="margin: 0; color: var(--text-secondary); font-size: 0.95rem;">
                    <i class="fas fa-heart" style="color: #ef4444; margin-right: 0.5rem;"></i>
                    <strong>Remember:</strong> ${weekData.emotionalHook}
                </p>
            </div>
        </div>
        
        <div class="challenge-submission-card">
            <h3><i class="fas fa-upload"></i> Submit Your Experience</h3>
            <form id="challengeSubmissionForm" onsubmit="submitChallenge(event)">
                <div class="form-group">
                    <label class="form-label">
                        <i class="fas fa-comment-alt"></i> Your Experience & Reflection
                    </label>
                    <textarea id="experienceDescription" class="form-textarea" rows="8" 
                              placeholder="Share your experience completing this challenge. What did you do? What did you learn? How did it impact you? Be honest, specific, and reflective. This is your opportunity to share your growth journey authentically..." required
                              onpaste="return false;" oncopy="return false;" oncut="return false;"></textarea>
                    <small class="form-hint">Write in your own words. Copy/paste is disabled to ensure authentic reflection. Share your genuine experience and insights.</small>
                </div>
                
                <div class="form-group">
                    <label class="form-label">
                        <i class="fas fa-check-circle"></i> Self-Assessment
                    </label>
                    <div class="assessment-grid">
                        <div class="assessment-item">
                            <label>Completeness</label>
                            <select id="completeness" class="form-select" required>
                                <option value="">Select...</option>
                                <option value="5">Excellent - Fully completed</option>
                                <option value="4">Good - Mostly completed</option>
                                <option value="3">Fair - Partially completed</option>
                                <option value="2">Needs Work</option>
                            </select>
                        </div>
                        <div class="assessment-item">
                            <label>Depth of Reflection</label>
                            <select id="reflectionDepth" class="form-select" required>
                                <option value="">Select...</option>
                                <option value="5">Excellent - Deep, honest reflection</option>
                                <option value="4">Good - Thoughtful insights</option>
                                <option value="3">Fair - Some reflection</option>
                                <option value="2">Surface level</option>
                            </select>
                        </div>
                        <div class="assessment-item">
                            <label>Learning & Growth</label>
                            <select id="learning" class="form-select" required>
                                <option value="">Select...</option>
                                <option value="5">Excellent - Significant learning</option>
                                <option value="4">Good - Gained insights</option>
                                <option value="3">Fair - Some learning</option>
                                <option value="2">Minimal learning</option>
                            </select>
                        </div>
                    </div>
                </div>
                
                <div class="submission-actions">
                    <button type="button" class="action-btn btn-secondary" onclick="window.location.href='dashboard.html'">
                        <i class="fas fa-times"></i>
                        <span>Cancel</span>
                    </button>
                    <button type="submit" class="action-btn btn-primary">
                        <i class="fas fa-paper-plane"></i>
                        <span>Submit Challenge</span>
                    </button>
                </div>
            </form>
        </div>
    `;
}

// Submit Challenge
async function submitChallenge(event) {
    event.preventDefault();
    
    if (!currentChallengeData) {
        alert('Challenge data not found.');
        return;
    }
    
    // Validate form fields exist
    const experienceDescriptionEl = document.getElementById('experienceDescription');
    const completenessEl = document.getElementById('completeness');
    const reflectionDepthEl = document.getElementById('reflectionDepth');
    const learningEl = document.getElementById('learning');
    
    if (!experienceDescriptionEl || !completenessEl || !reflectionDepthEl || !learningEl) {
        alert('Form fields not found. Please refresh the page and try again.');
        console.error('Missing form fields');
        return;
    }
    
    // Validate required fields
    if (!experienceDescriptionEl.value.trim()) {
        alert('Please share your experience and reflection.');
        experienceDescriptionEl.focus();
        return;
    }
    
    if (!completenessEl.value || !reflectionDepthEl.value || !learningEl.value) {
        alert('Please complete all self-assessment fields.');
        return;
    }
    
    // Get form data - only essential fields aligned with Miss Jennifer's framework
    const submissionData = {
        week: currentChallengeData.week,
        challengeTitle: currentChallengeData.challenge.title,
        experienceDescription: experienceDescriptionEl.value.trim(),
        completeness: parseInt(completenessEl.value),
        reflectionDepth: parseInt(reflectionDepthEl.value),
        learning: parseInt(learningEl.value),
        timestamp: new Date().toISOString()
    };
    
    // Get user info
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
    const quizResult = JSON.parse(sessionStorage.getItem('quizResult') || '{}');
    
    // Calculate score
    const basePoints = currentChallengeData.challenge.points;
    const selfAssessmentScore = (submissionData.completeness + submissionData.reflectionDepth + submissionData.learning) / 3;
    const adjustedPoints = Math.round(basePoints * (selfAssessmentScore / 5));
    
    try {
        // Show loading
        const form = event.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Submitting...</span>';
            submitBtn.disabled = true;
        }
        
        // Complete challenge locally first (always succeeds)
        const challengeData = {
            ...currentChallengeData.challenge,
            points: adjustedPoints,
            adjustedPoints: adjustedPoints,
            submission: submissionData
        };
        
        completeWeekChallenge(currentChallengeData.week, challengeData);
        
        // Try to submit to Google Form (but don't fail if it doesn't work)
        // Only essential data aligned with Miss Jennifer's framework
        const googleFormData = {
            name: userInfo.name || quizResult.name || 'Unknown',
            entryNumber: userInfo.entryNumber || quizResult.entryNumber || 'Unknown',
            department: userInfo.department || quizResult.department || 'Unknown',
            level: userInfo.level || quizResult.level || 'Unknown',
            week: currentChallengeData.week,
            challengeTitle: currentChallengeData.challenge.title,
            experienceDescription: submissionData.experienceDescription,
            completeness: submissionData.completeness,
            reflectionDepth: submissionData.reflectionDepth,
            learning: submissionData.learning,
            adjustedPoints: adjustedPoints,
            badge: currentChallengeData.badge,
            timestamp: new Date().toLocaleString()
        };
        
        // Submit to Google Form (non-blocking)
        submitChallengeToGoogleForm(googleFormData)
            .then(result => {
                console.log('Google Form submission result:', result);
            })
            .catch(error => {
                console.error('Google Form submission error:', error);
                console.error('Error details:', {
                    message: error.message,
                    stack: error.stack,
                    formData: googleFormData
                });
                // Continue anyway - challenge is already saved locally
            });
        
        // Show success immediately (challenge is saved locally)
        showSubmissionSuccess(adjustedPoints, currentChallengeData.badge);
        
        // Redirect to dashboard after 3 seconds
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 3000);
        
    } catch (error) {
        console.error('Error submitting challenge:', error);
        console.error('Full error details:', {
            message: error.message,
            stack: error.stack,
            name: error.name
        });
        
        // Show more helpful error message
        const errorMsg = `There was an error submitting your challenge.\n\nYour progress has been saved locally.\n\nError: ${error.message || 'Unknown error'}\n\nPlease check the browser console (F12) for more details.\n\nYou can try submitting again or contact support.`;
        alert(errorMsg);
        
        // Re-enable submit button
        const submitBtn = event.target.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> <span>Submit Challenge</span>';
            submitBtn.disabled = false;
        }
    }
}

// Submit to Google Form
async function submitChallengeToGoogleForm(data) {
    // IMPORTANT: Replace this URL with your NEW Google Form URL for challenge submissions
    // See CHALLENGE_FORM_SETUP.md for detailed instructions
    const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScVLgcvXVi6cdB2Gfao8C-QyFzN8VRdN73TFNXBoVg8SN7wFw/viewform';
    
    if (!GOOGLE_FORM_URL || GOOGLE_FORM_URL.includes('YOUR_CHALLENGE_FORM_URL_HERE') || GOOGLE_FORM_URL.includes('YOUR_GOOGLE_FORM_URL')) {
        console.warn('Challenge Google Form URL not configured. See CHALLENGE_FORM_SETUP.md for instructions.');
        return Promise.resolve(false);
    }
    
    // IMPORTANT: Replace these Entry IDs with your actual Google Form field Entry IDs
    // See CHALLENGE_FORM_SETUP.md for detailed instructions on how to find Entry IDs
    // Only essential fields aligned with Miss Jennifer's framework
    const FORM_ENTRY_IDS = {
        name: 'entry.565449595',              // Full Name field ID
        entryNumber: 'entry.636017517',       // Entry Number field ID
        department: 'entry.1922258152',        // Department field ID
        level: 'entry.732576944',             // Level field ID
        week: 'entry.375455758',              // Week Number field ID
        challengeTitle: 'entry.1798961079',    // Challenge Title field ID
        experienceDescription: 'entry.911534933', // Experience Description field ID
        completeness: 'entry.2141375808',      // Completeness Score field ID
        reflectionDepth: 'entry.1868287956',   // Reflection Depth Score field ID
        learning: 'entry.1969190436',          // Learning Score field ID
        adjustedPoints: 'entry.1021217663',    // Adjusted Points field ID
        badge: 'entry.963660070',            // Badge Earned field ID
        timestamp: 'entry.1492343367'         // Submission Timestamp field ID
    };
    
    // Check if Entry IDs are still placeholders
    if (FORM_ENTRY_IDS.name.includes('XXXXXXXXX')) {
        console.warn('Challenge form Entry IDs not configured. See CHALLENGE_FORM_SETUP.md for instructions.');
        return Promise.resolve(false);
    }
    
    // Validate Entry IDs format
    const entryIdPattern = /^entry\.\d+$/;
    for (const [key, value] of Object.entries(FORM_ENTRY_IDS)) {
        const trimmed = String(value).trim();
        if (!entryIdPattern.test(trimmed)) {
            console.error(`Invalid Entry ID format for ${key}: "${value}" (should be like "entry.1234567890")`);
            return Promise.reject(new Error(`Invalid Entry ID format for ${key}`));
        }
    }
    
    // Validate required data
    if (!data.experienceDescription || !data.experienceDescription.trim()) {
        console.error('Missing required field: experienceDescription');
        return Promise.reject(new Error('Experience description is required'));
    }
    
    const formBaseUrl = GOOGLE_FORM_URL.replace('/viewform', '/formResponse');
    
    console.log('Form submission details:', {
        formUrl: formBaseUrl,
        entryIds: FORM_ENTRY_IDS,
        dataKeys: Object.keys(data)
    });
    
    return new Promise((resolve, reject) => {
        try {
            // Trim all Entry IDs to remove any whitespace
            const trimmedEntryIds = {};
            Object.keys(FORM_ENTRY_IDS).forEach(key => {
                trimmedEntryIds[key] = String(FORM_ENTRY_IDS[key]).trim();
            });
            
            console.log('Submitting to Google Form:', {
                url: formBaseUrl,
                data: data,
                entryIds: trimmedEntryIds
            });
            
            const iframe = document.createElement('iframe');
            iframe.name = 'hidden_iframe_' + Date.now();
            iframe.style.display = 'none';
            iframe.style.width = '0';
            iframe.style.height = '0';
            iframe.style.border = 'none';
            iframe.style.position = 'absolute';
            iframe.style.left = '-9999px';
            document.body.appendChild(iframe);
            
            // Add error handler for iframe
            iframe.onload = function() {
                console.log('Iframe loaded - checking for errors');
                try {
                    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                    if (iframeDoc.body) {
                        const bodyText = iframeDoc.body.innerText || iframeDoc.body.textContent || '';
                        if (bodyText.includes('error') || bodyText.includes('Error')) {
                            console.error('Form submission error detected:', bodyText);
                        } else {
                            console.log('Form submitted successfully');
                        }
                    }
                } catch (e) {
                    // Cross-origin restrictions - this is normal
                    console.log('Cannot access iframe content (normal for cross-origin)');
                }
            };
            
            const form = document.createElement('form');
            form.method = 'POST';
            form.action = formBaseUrl;
            form.target = iframe.name;
            form.style.display = 'none';
            form.acceptCharset = 'UTF-8';
            
            // Add all form fields with proper Entry IDs - only essential data
            const fields = [
                { id: trimmedEntryIds.name, value: data.name || 'Unknown' },
                { id: trimmedEntryIds.entryNumber, value: data.entryNumber || 'Unknown' },
                { id: trimmedEntryIds.department, value: data.department || 'Unknown' },
                { id: trimmedEntryIds.level, value: data.level || 'Unknown' },
                { id: trimmedEntryIds.week, value: String(data.week || '') },
                { id: trimmedEntryIds.challengeTitle, value: data.challengeTitle || '' },
                { id: trimmedEntryIds.experienceDescription, value: data.experienceDescription || '' },
                { id: trimmedEntryIds.completeness, value: String(data.completeness || '') },
                { id: trimmedEntryIds.reflectionDepth, value: String(data.reflectionDepth || '') },
                { id: trimmedEntryIds.learning, value: String(data.learning || '') },
                { id: trimmedEntryIds.adjustedPoints, value: String(data.adjustedPoints || '') },
                { id: trimmedEntryIds.badge, value: data.badge || '' },
                { id: trimmedEntryIds.timestamp, value: data.timestamp || new Date().toLocaleString() }
            ];
            
            // Log fields being submitted
            console.log('Form fields to submit:', fields);
            
            fields.forEach(field => {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = field.id.trim(); // Ensure no whitespace
                let fieldValue = String(field.value || '');
                // Google Forms has character limits - truncate if needed
                if (fieldValue.length > 50000) {
                    console.warn(`Field ${field.id} value too long, truncating`);
                    fieldValue = fieldValue.substring(0, 50000);
                }
                input.value = fieldValue;
                form.appendChild(input);
                
                // Log each field for debugging
                console.log(`Adding field: ${field.id} = ${fieldValue.substring(0, 100)}${fieldValue.length > 100 ? '...' : ''}`);
            });
            
            document.body.appendChild(form);
            
            // Submit form
            form.submit();
            
            // Clean up after submission (give it time to submit)
            setTimeout(() => {
                try {
                    iframe.remove();
                    form.remove();
                } catch (e) {
                    console.warn('Cleanup warning:', e);
                }
                // Always resolve - form submission is fire-and-forget
                resolve(true);
            }, 3000); // Increased timeout
            
        } catch (error) {
            console.error('Error in Google Form submission:', error);
            console.error('Error details:', {
                message: error.message,
                stack: error.stack,
                data: data
            });
            reject(error);
        }
    });
}

// Show Submission Success
function showSubmissionSuccess(points, badge) {
    const container = document.getElementById('challengeContainer');
    container.innerHTML = `
        <div class="success-container">
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h1 class="success-title">Challenge Submitted Successfully!</h1>
            <div class="success-stats">
                <div class="stat-box">
                    <div class="stat-value">${points}</div>
                    <div class="stat-label">Points Earned</div>
                </div>
                <div class="stat-box">
                    <div class="stat-value"><i class="fas fa-trophy"></i></div>
                    <div class="stat-label">${badge}</div>
                </div>
            </div>
            <p class="success-message">Your project has been submitted and your progress has been updated!</p>
            <p class="redirect-message">Redirecting to dashboard...</p>
        </div>
    `;
}

// Show Challenge Completed
function showChallengeCompleted(weekData) {
    const container = document.getElementById('challengeContainer');
    const challenge = userProgress.challenges[weekData.week];
    
    container.innerHTML = `
        <div class="completed-container">
            <div class="completed-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h1 class="completed-title">Challenge Already Completed</h1>
            <div class="completed-info">
                <p><strong>Week ${weekData.week}:</strong> ${weekData.challenge.title}</p>
                <p><strong>Points Earned:</strong> ${challenge.points}</p>
                <p><strong>Badge:</strong> ${weekData.badge}</p>
                <p><strong>Completed:</strong> ${new Date(challenge.completedAt).toLocaleString()}</p>
            </div>
            <button class="action-btn btn-primary" onclick="window.location.href='dashboard.html'">
                <i class="fas fa-home"></i>
                <span>Back to Dashboard</span>
            </button>
        </div>
    `;
}
