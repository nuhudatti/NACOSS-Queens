// Quiz State Management
let currentQuestionIndex = 0;
let userAnswers = [];
let userInfo = {
    name: '',
    department: '',
    level: '',
    entryNumber: ''
};

// Initialize Quiz
document.addEventListener('DOMContentLoaded', function() {
    const userInfoForm = document.getElementById('userInfoForm');
    
    if (userInfoForm) {
        userInfoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            userInfo.name = document.getElementById('fullName').value.trim();
            userInfo.department = document.getElementById('department').value.trim();
            userInfo.level = document.getElementById('level').value;
            userInfo.entryNumber = document.getElementById('entryNumber').value.trim();
            
            if (userInfo.name && userInfo.department && userInfo.level && userInfo.entryNumber) {
                // Save user info to localStorage
                localStorage.setItem('userInfo', JSON.stringify(userInfo));
                
                document.getElementById('userInfoSection').style.display = 'none';
                document.getElementById('quizSection').style.display = 'block';
                loadQuestion(0);
            }
        });
    }
});

// Load Question
function loadQuestion(index) {
    if (index < 0 || index >= quizData.questions.length) return;
    
    currentQuestionIndex = index;
    const question = quizData.questions[index];
    
    // Update progress
    const progress = ((index + 1) / quizData.questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    document.getElementById('progressText').textContent = `Question ${index + 1} of ${quizData.questions.length}`;
    
    // Update question number
    document.getElementById('questionNumber').textContent = `Question ${index + 1}`;
    
    // Update question text
    document.getElementById('questionText').textContent = question.question;
    
    // Clear and populate options
    const optionsList = document.getElementById('optionsList');
    optionsList.innerHTML = '';
    
    question.options.forEach((option, optionIndex) => {
        const li = document.createElement('li');
        li.className = 'option-item';
        
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'option-btn';
        button.textContent = option.text;
        
        // Check if already answered
        if (userAnswers[index] === optionIndex) {
            button.classList.add('selected');
        }
        
        button.addEventListener('click', function() {
            // Remove previous selection
            document.querySelectorAll('.option-btn').forEach(btn => {
                btn.classList.remove('selected');
            });
            
            // Select this option
            button.classList.add('selected');
            userAnswers[index] = optionIndex;
            
            // Enable next button
            document.getElementById('nextBtn').disabled = false;
        });
        
        li.appendChild(button);
        optionsList.appendChild(li);
    });
    
    // Update navigation buttons
    document.getElementById('prevBtn').style.display = index > 0 ? 'flex' : 'none';
    document.getElementById('nextBtn').style.display = index < quizData.questions.length - 1 ? 'flex' : 'none';
    document.getElementById('submitBtn').style.display = index === quizData.questions.length - 1 ? 'flex' : 'none';
    
    // Check if current question is answered
    if (userAnswers[index] !== undefined) {
        document.getElementById('nextBtn').disabled = false;
    } else {
        document.getElementById('nextBtn').disabled = true;
    }
}

// Previous Question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        loadQuestion(currentQuestionIndex - 1);
    }
}

// Next Question
function nextQuestion() {
    if (userAnswers[currentQuestionIndex] === undefined) {
        alert('Please select an answer before proceeding.');
        return;
    }
    
    if (currentQuestionIndex < quizData.questions.length - 1) {
        loadQuestion(currentQuestionIndex + 1);
    }
}

// Calculate Score
function calculateScore() {
    let totalScore = 0;
    
    quizData.questions.forEach((question, index) => {
        const selectedOptionIndex = userAnswers[index];
        if (selectedOptionIndex !== undefined) {
            totalScore += question.options[selectedOptionIndex].score;
        }
    });
    
    return totalScore;
}

// Determine Queen Type
function determineQueenType(score) {
    for (const [type, data] of Object.entries(queenTypes)) {
        if (score >= data.range[0] && score <= data.range[1]) {
            return { type, ...data };
        }
    }
    return { type: 'The Silent Builder', ...queenTypes['The Silent Builder'] };
}

// Submit Quiz
async function submitQuiz() {
    if (userAnswers[currentQuestionIndex] === undefined) {
        showMessage('Please select an answer before submitting.', 'error');
        return;
    }
    
    // Check if all questions are answered
    if (userAnswers.length < quizData.questions.length) {
        showMessage('Please answer all questions before submitting.', 'error');
        return;
    }
    
    const score = calculateScore();
    const queenTypeData = determineQueenType(score);
    
    // Prepare submission data
    const submissionData = {
        ...userInfo,
        answers: userAnswers.map((answerIndex, qIndex) => ({
            questionId: quizData.questions[qIndex].id,
            question: quizData.questions[qIndex].question,
            selectedOption: answerIndex,
            selectedText: quizData.questions[qIndex].options[answerIndex].text,
            score: quizData.questions[qIndex].options[answerIndex].score
        })),
        totalScore: score,
        queenType: queenTypeData.type,
        timestamp: new Date().toISOString()
    };
    
    // Show loading message
    showMessage('Submitting your assessment...', 'info');
    
    // Submit to Google Form
    const submitted = await submitToGoogleForm(submissionData);
    
    if (submitted) {
        // Store in sessionStorage for results page
        sessionStorage.setItem('quizResult', JSON.stringify(submissionData));
        
        // Save to localStorage for leaderboard
        saveSubmission(submissionData);
        
        // Show success message
        showMessage('Assessment submitted successfully! Redirecting to your results...', 'success');
        
        // Save user info to localStorage for dashboard
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    
    // Redirect to results page after 2 seconds
        setTimeout(() => {
            window.location.href = 'results.html';
        }, 2000);
    } else {
        // Still proceed even if Google Form submission fails
        sessionStorage.setItem('quizResult', JSON.stringify(submissionData));
        saveSubmission(submissionData);
        showMessage('Assessment saved locally. Redirecting to results...', 'info');
        setTimeout(() => {
            window.location.href = 'results.html';
        }, 2000);
    }
}

// Submit to Google Form
async function submitToGoogleForm(data) {
    // IMPORTANT: Replace this URL with your actual Google Form URL
    // To get your Google Form URL:
    // 1. Create a Google Form
    // 2. Click "Send" → "Get link" → Copy the form URL
    // 3. Replace the URL below
    const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfISS9oqF7SLhybyRmWNOCYF8IlhdlcUc_IA2EYZpVL_R0nZQ/viewform';
    
    // IMPORTANT: Replace these entry IDs with your actual Google Form field IDs
    // To find entry IDs: Inspect your Google Form fields and look for name="entry.XXXXXXXXX"
    const FORM_ENTRY_IDS = {
        name: 'entry.1289059110',           // Full Name field ID
        department: 'entry.1631402380',   // Department field ID
        level: 'entry.1347937390',         // Level field ID
        entryNumber: 'entry.640184543',  // Entry Number field ID
        totalScore: 'entry.1277266111',   // Total Score field ID
        queenType: 'entry.947417913',    // Identity Type field ID
        answers: 'entry.1747606590',      // All Answers field ID
        timestamp: 'entry.937796267'    // Submission Date field ID
    };
    
    if (!GOOGLE_FORM_URL || GOOGLE_FORM_URL === 'YOUR_GOOGLE_FORM_URL_HERE') {
        console.warn('Google Form URL not configured. See GOOGLE_FORM_SETUP.md for instructions.');
        return false;
    }
    
    try {
        // Format answers as text
        const answersText = data.answers.map((ans, idx) => 
            `Q${idx + 1}: ${ans.question}\nAnswer: ${ans.selectedText} (Score: ${ans.score})`
        ).join('\n\n');
        
        // Build form submission URL
        const formBaseUrl = GOOGLE_FORM_URL.replace('/viewform', '/formResponse');
        
        // Method: Submit using hidden iframe (most reliable)
        return new Promise((resolve) => {
            const iframe = document.createElement('iframe');
            iframe.name = 'hidden_iframe';
            iframe.style.display = 'none';
            iframe.style.width = '0';
            iframe.style.height = '0';
            document.body.appendChild(iframe);
            
            const form = document.createElement('form');
            form.method = 'POST';
            form.action = formBaseUrl;
            form.target = 'hidden_iframe';
            
            // Add all form fields
            Object.keys(FORM_ENTRY_IDS).forEach(key => {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = FORM_ENTRY_IDS[key];
                
                if (key === 'name') input.value = data.name;
                else if (key === 'department') input.value = data.department;
                else if (key === 'level') input.value = data.level;
                else if (key === 'entryNumber') input.value = data.entryNumber;
                else if (key === 'totalScore') input.value = String(data.totalScore);
                else if (key === 'queenType') input.value = data.queenType;
                else if (key === 'answers') input.value = answersText;
                else if (key === 'timestamp') input.value = new Date().toLocaleString();
                
                form.appendChild(input);
            });
            
            document.body.appendChild(form);
            
            // Submit form
            form.submit();
            
            // Clean up after submission
            setTimeout(() => {
                iframe.remove();
                form.remove();
                resolve(true);
            }, 2000);
        });
        
    } catch (error) {
        console.error('Error submitting to Google Form:', error);
        return false;
    }
}

// Show Message Function
function showMessage(message, type = 'info') {
    // Remove existing message if any
    const existingMsg = document.getElementById('submissionMessage');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.id = 'submissionMessage';
    messageDiv.className = `submission-message submission-message-${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 
                 type === 'error' ? 'fa-exclamation-circle' : 
                 'fa-info-circle';
    
    messageDiv.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    // Insert before quiz section
    const quizSection = document.getElementById('quizSection');
    if (quizSection && quizSection.parentNode) {
        quizSection.parentNode.insertBefore(messageDiv, quizSection);
    } else {
        document.body.appendChild(messageDiv);
    }
    
    // Auto remove after 5 seconds for info messages
    if (type === 'info') {
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }
}

// Save Submission to LocalStorage (for GitHub Pages)
function saveSubmission(data) {
    try {
        const submissions = JSON.parse(localStorage.getItem('quizSubmissions') || '[]');
        submissions.push(data);
        
        // Sort by score descending
        submissions.sort((a, b) => b.totalScore - a.totalScore);
        
        // Add rank
        submissions.forEach((sub, index) => {
            sub.rank = index + 1;
        });
        
        // Keep only last 1000 submissions
        const limitedSubmissions = submissions.slice(0, 1000);
        
        localStorage.setItem('quizSubmissions', JSON.stringify(limitedSubmissions));
        return true;
    } catch (error) {
        console.error('Error saving submission:', error);
        return false;
    }
}
