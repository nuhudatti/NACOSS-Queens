// NACOSS Queens 12-Week Growth Journey Framework
// Based on Miss Jennifer Ufedo Sunday's Structured Framework

// ============================================
// Miss Jennifer Explainer Videos (Cloudinary)
// ============================================
// Add your Cloudinary video URL for each week. Upload videos to Cloudinary,
// then paste the Video URL here (e.g. https://res.cloudinary.com/YOUR_CLOUD/video/upload/v123/xyz.mp4).
// Leave empty if no video for that week.
const EXPLAINER_VIDEO_URLS = {
    1: '',   // Week 1: Temperament & Behavioral Patterns
    2: '',   // Week 2: Emotional Triggers & Reaction Control
    3: '',   // Week 3: Identity Engineering
    4: '',   // Week 4: Discipline & Delayed Gratification
    5: '',   // Week 5: Growth vs Fixed Mindset
    6: '',   // Week 6: Emotional Intelligence in Tech Spaces
    7: '',   // Week 7: Social Dynamics & Visibility
    8: '',   // Week 8: Anti-Fragility
    9: '',   // Week 9: Skill Stacking
    10: '',  // Week 10: Strategic Networking
    11: '',  // Week 11: Personal Branding
    12: ''   // Week 12: 3-Year Vision Blueprint
};

// Optional: Cloudinary image URL as video poster/thumbnail (e.g. https://res.cloudinary.com/.../image/upload/.../poster.jpg)
const EXPLAINER_VIDEO_POSTERS = {
    1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: '', 8: '', 9: '', 10: '', 11: '', 12: ''
};

const growthFramework = {
    month1: {
        title: "Month 1: Internal Clarity",
        description: "Building self-awareness and emotional foundation",
        weeks: [
            {
                week: 1,
                title: "Temperament & Behavioral Patterns",
                coreIdea: "Understanding your natural wiring and how it shapes your responses",
                study: [
                    "Four temperaments (basic psychology articles)",
                    "Intro personality frameworks (MBTI basics, Big Five overview)"
                ],
                movie: "Inside Out",
                movieReason: "Simple, emotional, relatable exploration of emotions and personality",
                activity: "Identify: Your dominant temperament, Your stress reaction, One weakness you must manage",
                reflectionPrompt: "How does understanding your temperament change how you see yourself? What patterns do you notice?",
                challenge: {
                    title: "Share Your Self-Discovery Experience",
                    description: "After studying temperaments and watching Inside Out, share a real experience where you recognized your temperament patterns in action. Describe: (1) The situation, (2) How your temperament showed up, (3) What you learned about yourself. You can share this as a written reflection, voice note, video, or creative expression.",
                    submissionGuide: "How do I do this? Reflect on a recent moment where you saw your temperament clearly. Write it down, record yourself talking about it, create a visual representation, or express it creatively. The goal is authentic self-awareness, not perfection.",
                    points: 50,
                    skills: ["Self-awareness", "Reflection", "Personal Growth"],
                    inspiration: "Understanding yourself is the first step to growth. Share your discovery authentically."
                },
                badge: "Temperament Queen",
                badgeDescription: "You've discovered the patterns that shape you",
                emotionalHook: "Before you can change, you must understand. This week, you meet yourself."
            },
            {
                week: 2,
                title: "Emotional Triggers & Reaction Control",
                coreIdea: "Mastering your emotional responses through awareness and regulation",
                study: [
                    "Emotional regulation basics",
                    "Amygdala vs rational brain (simple neuroscience)",
                    "Daniel Goleman on emotional intelligence"
                ],
                movie: "The Pursuit of Happyness",
                movieReason: "Emotional control under hardship - resilience in action",
                activity: "Ask yourself: 'What triggers you most? What is your default reaction?'",
                reflectionPrompt: "When did you last lose control emotionally? What triggered it? How could awareness have changed the outcome?",
                challenge: {
                    title: "Emotional Awareness Experience",
                    description: "Track your emotional triggers for 3 days. Document: (1) What triggered you, (2) Your immediate reaction, (3) How you handled it (or wish you had), (4) One insight about your emotional patterns. Share your experience and what you learned about your emotional responses.",
                    submissionGuide: "How do I do this? Keep a simple journal for 3 days. Note moments when you felt triggered emotionally. Write about them honestly. Then share your biggest insight or create a visual representation of your emotional patterns.",
                    points: 50,
                    skills: ["Emotional Intelligence", "Self-regulation", "Awareness"],
                    inspiration: "Your emotions are messengers. This week, you learn their language."
                },
                badge: "Emotional Intelligence Queen",
                badgeDescription: "You've learned to observe your emotions without being controlled by them",
                emotionalHook: "Emotions are messengers. This week, you learn their language."
            },
            {
                week: 3,
                title: "Identity Engineering",
                coreIdea: "Consciously shaping who you become through intentional habits",
                study: [
                    "Atomic Habits (James Clear – identity-based habits)",
                    "Self-concept psychology basics"
                ],
                movie: "The Devil Wears Prada",
                movieReason: "Identity shift under pressure - who you become when challenged",
                activity: "Write: 'I am becoming a woman who ______.' Fill in the blank with intention.",
                reflectionPrompt: "Who are you becoming? What habits align with that identity? What needs to change?",
                challenge: {
                    title: "Identity Statement & Action Plan",
                    description: "Create your identity statement: 'I am becoming a woman who ______.' Then share: (1) Your complete identity statement, (2) Three habits that align with this identity, (3) One habit you'll start this week, (4) How you'll track your progress. Express this creatively - write it, create a vision board, record a video, or design a personal manifesto.",
                    submissionGuide: "How do I do this? Write your identity statement first. Then think about what actions/habits support that identity. Create something visual or written that represents who you're becoming. Be specific and intentional.",
                    points: 50,
                    skills: ["Identity Formation", "Habit Building", "Intentional Growth"],
                    inspiration: "Your identity isn't fixed - it's a work in progress. Build it intentionally."
                },
                badge: "Identity Builder Queen",
                badgeDescription: "You're consciously crafting who you become",
                emotionalHook: "You're not who you were. You're becoming who you choose to be."
            },
            {
                week: 4,
                title: "Discipline & Delayed Gratification",
                coreIdea: "Building the muscle of discipline through small, consistent actions",
                study: [
                    "Marshmallow experiment",
                    "Dopamine & habit loops"
                ],
                movie: "The Social Dilemma",
                movieReason: "Attention economy awareness - understanding what competes for your focus",
                activity: "7-day discipline challenge - choose one thing and do it consistently",
                reflectionPrompt: "What's hardest for you to say no to? How does instant gratification steal from your future self?",
                challenge: {
                    title: "7-Day Discipline Challenge Experience",
                    description: "Complete a 7-day discipline challenge. Choose ONE thing to do consistently for 7 days (e.g., wake up at a specific time, read for 30 minutes, exercise, meditate, etc.). Share: (1) What you chose and why, (2) Your daily experience (what was easy/hard), (3) What you learned about discipline, (4) How this changed your perspective on delayed gratification.",
                    submissionGuide: "How do I do this? Pick ONE simple habit. Do it for 7 days straight. Document your journey - write daily notes, take photos, create a visual tracker, or record voice memos. Share your experience and insights.",
                    points: 75,
                    skills: ["Discipline", "Consistency", "Self-mastery"],
                    inspiration: "Discipline is choosing between what you want now and what you want most."
                },
                badge: "Discipline Queen",
                badgeDescription: "You've proven you can do hard things consistently",
                emotionalHook: "The best version of you requires saying no to good things for great things."
            }
        ]
    },
    month2: {
        title: "Month 2: Mental Strength & Social Intelligence",
        description: "Developing resilience and emotional intelligence in professional spaces",
        weeks: [
            {
                week: 5,
                title: "Growth vs Fixed Mindset",
                coreIdea: "Transforming limitations into opportunities for growth",
                study: [
                    "Carol Dweck growth mindset summary"
                ],
                movie: "Hidden Figures",
                movieReason: "Growth under limitation - breaking barriers through mindset",
                activity: "Rewrite one limiting belief. Turn 'I can't' into 'I'm learning to'",
                reflectionPrompt: "What belief about yourself limits you most? How would your life change if you believed you could grow?",
                challenge: {
                    title: "Limiting Belief Transformation",
                    description: "Identify ONE limiting belief you hold about yourself. Then: (1) Write it down as it currently exists, (2) Transform it into a growth mindset statement (I can't → I'm learning to), (3) Share a real example of when you applied this new mindset, (4) Create something that represents this transformation (written reflection, art, video, poem, etc.).",
                    submissionGuide: "How do I do this? Think of something you tell yourself you 'can't' do. Rewrite it as 'I'm learning to...' Then find one small way you've already started learning or could start. Express this transformation creatively.",
                    points: 50,
                    skills: ["Growth Mindset", "Self-belief", "Transformation"],
                    inspiration: "Your beliefs shape your reality. Transform beliefs that limit you."
                },
                badge: "Growth Mindset Queen",
                badgeDescription: "You've shifted from 'I can't' to 'I'm learning'",
                emotionalHook: "Your potential isn't fixed. It's waiting to be unlocked."
            },
            {
                week: 6,
                title: "Emotional Intelligence in Tech Spaces",
                coreIdea: "Navigating professional relationships with emotional intelligence",
                study: [
                    "Goleman's 5 EI components",
                    "Workplace communication basics"
                ],
                movie: "The Intern",
                movieReason: "Maturity & calm presence - emotional intelligence in action",
                activity: "Roleplay professional conflict - practice responding, not reacting",
                reflectionPrompt: "How do you handle conflict in professional settings? What would emotional intelligence look like in your tech career?",
                challenge: {
                    title: "Professional Communication Experience",
                    description: "Reflect on a professional or academic situation where emotional intelligence mattered (or would have mattered). Share: (1) The situation, (2) How you responded (or wish you had), (3) What emotional intelligence principles you applied (or could apply), (4) What you learned about professional communication. You can write about a real experience, create a scenario response, or record a reflection.",
                    submissionGuide: "How do I do this? Think of a time in class, group project, or professional setting where emotions were involved. Reflect on how emotional intelligence could have helped. Write about it, create a response plan, or share insights.",
                    points: 75,
                    skills: ["Emotional Intelligence", "Professional Communication", "Self-awareness"],
                    inspiration: "Technical skills get you hired. Emotional intelligence gets you promoted."
                },
                badge: "EI Tech Queen",
                badgeDescription: "You navigate tech spaces with emotional wisdom",
                emotionalHook: "In a world of code, human connection is your superpower."
            },
            {
                week: 7,
                title: "Social Dynamics & Visibility",
                coreIdea: "Understanding power dynamics and building professional presence",
                study: [
                    "Basic power dynamics",
                    "Personal branding fundamentals"
                ],
                movie: "Legally Blonde",
                movieReason: "Competence + perception shift - being underestimated and proving worth",
                activity: "Introduce yourself like a professional - craft your 30-second professional pitch",
                reflectionPrompt: "How do people perceive you? How do you want to be perceived? What's the gap?",
                challenge: {
                    title: "Professional Introduction & Brand Statement",
                    description: "Create your professional introduction: (1) Write your 30-second professional pitch, (2) Record yourself delivering it (audio or video), (3) Share how you want to be perceived professionally, (4) Identify one action you'll take to bridge the gap between current and desired perception. Express this as a written pitch, video introduction, LinkedIn post, or creative presentation.",
                    submissionGuide: "How do I do this? Write a 30-second introduction that includes who you are, what you're studying, your interests, and your goals. Practice saying it out loud. Record it. Share your pitch and your insights about professional presence.",
                    points: 75,
                    skills: ["Personal Branding", "Professional Presence", "Self-presentation"],
                    inspiration: "Your brand is what people say about you when you're not in the room."
                },
                badge: "Visibility Queen",
                badgeDescription: "You've learned to show up authentically and powerfully",
                emotionalHook: "Don't shrink to fit. Expand to stand out."
            },
            {
                week: 8,
                title: "Anti-Fragility",
                coreIdea: "Becoming stronger through challenges, not despite them",
                study: [
                    "Concept of anti-fragility (simplified)",
                    "Failure reframe psychology"
                ],
                movie: "Rocky",
                movieReason: "Resilience training - getting back up stronger",
                activity: "Failure reflection sheet - document a failure and extract lessons",
                reflectionPrompt: "What failure taught you the most? How did it make you stronger? What would you tell your past self?",
                challenge: {
                    title: "Failure to Growth Story",
                    description: "Share a failure or setback that taught you something valuable. Include: (1) What happened, (2) How it felt at the time, (3) What you learned from it, (4) How it made you stronger, (5) What you'd tell your past self. Express this as a written story, video reflection, art piece, or creative narrative.",
                    submissionGuide: "How do I do this? Think of a time you failed or faced a setback. Write about it honestly - what happened, how you felt, what you learned. Reframe it as a growth opportunity. Share your story and insights.",
                    points: 75,
                    skills: ["Resilience", "Growth from Failure", "Reflection"],
                    inspiration: "Failure isn't the opposite of success - it's part of it."
                },
                badge: "Resilience Queen",
                badgeDescription: "You've learned to thrive under pressure",
                emotionalHook: "You don't break. You bend, learn, and come back stronger."
            }
        ]
    },
    month3: {
        title: "Month 3: Strategic Positioning",
        description: "Building strategic skills and positioning for long-term success",
        weeks: [
            {
                week: 9,
                title: "Skill Stacking",
                coreIdea: "Combining multiple skills to create unique value",
                study: [
                    "Skill stacking concept",
                    "Marketable tech skills research"
                ],
                movie: "Joy",
                movieReason: "Building something from nothing - entrepreneurship and skill combination",
                activity: "Skill map worksheet - visualize your current skills and identify gaps",
                reflectionPrompt: "What unique combination of skills do you have? What skills would multiply your value?",
                challenge: {
                    title: "Personal Skill Map & Strategy",
                    description: "Create your personal skill map: (1) List your current skills (technical and soft skills), (2) Identify skills that complement each other, (3) Identify 2-3 skills you want to add to create a unique combination, (4) Create a plan for skill development. Express this as a visual map, written strategy, infographic, or creative representation.",
                    submissionGuide: "How do I do this? Write down all your skills. Think about which ones work well together. Identify what's missing. Create a visual or written plan showing your current skills and your skill development strategy.",
                    points: 100,
                    skills: ["Skill Development", "Strategic Thinking", "Self-assessment"],
                    inspiration: "One skill makes you good. Multiple skills make you irreplaceable."
                },
                badge: "Skill Stacker Queen",
                badgeDescription: "You're building a unique combination of skills",
                emotionalHook: "Your unique skill combination is your competitive advantage."
            },
            {
                week: 10,
                title: "Strategic Networking",
                coreIdea: "Building meaningful professional relationships strategically",
                study: [
                    "Weak ties theory",
                    "Networking psychology"
                ],
                movie: "The Social Network",
                movieReason: "Network leverage - how connections create opportunities",
                activity: "Each person reaches out to 1 new connection - practice strategic networking",
                reflectionPrompt: "Who's in your network? Who should be? How do you add value to others?",
                challenge: {
                    title: "Strategic Networking Experience",
                    description: "Reach out to ONE new professional connection this week. Share: (1) Who you reached out to and why, (2) How you initiated contact, (3) What value you offered them, (4) What you learned from the interaction, (5) How you'll maintain this connection. Document this as a written reflection, video, or case study.",
                    submissionGuide: "How do I do this? Identify someone in your field or someone you admire. Reach out via LinkedIn, email, or in person. Offer value first. Share your experience and what you learned about networking.",
                    points: 100,
                    skills: ["Networking", "Relationship Building", "Professional Development"],
                    inspiration: "Your network is your net worth. Build it strategically."
                },
                badge: "Network Queen",
                badgeDescription: "You're building strategic professional relationships",
                emotionalHook: "Opportunities don't come to you. They come through people you know."
            },
            {
                week: 11,
                title: "Personal Branding",
                coreIdea: "Crafting and communicating your professional identity",
                study: [
                    "LinkedIn optimization basics",
                    "Reputation psychology"
                ],
                movie: "The Founder",
                movieReason: "Positioning & perception - how branding creates value",
                activity: "Update LinkedIn bio - craft your professional story",
                reflectionPrompt: "What story does your online presence tell? What story do you want it to tell?",
                challenge: {
                    title: "Personal Brand Audit & Update",
                    description: "Audit and update your personal brand: (1) Review your current online presence (LinkedIn, social media), (2) Identify what story it currently tells, (3) Write your desired brand story, (4) Update at least one platform (LinkedIn bio, profile, etc.), (5) Share before/after and your brand strategy. Document this as screenshots, written reflection, or video walkthrough.",
                    submissionGuide: "How do I do this? Look at your LinkedIn and social media profiles. What do they say about you? Write what you want them to say. Update your LinkedIn bio to reflect your professional brand. Share your process.",
                    points: 125,
                    skills: ["Personal Branding", "Online Presence", "Professional Identity"],
                    inspiration: "Your brand is your reputation. Build it intentionally."
                },
                badge: "Brand Queen",
                badgeDescription: "You've crafted a compelling professional brand",
                emotionalHook: "Your brand is what people remember when you're gone."
            },
            {
                week: 12,
                title: "3-Year Vision Blueprint",
                coreIdea: "Designing your future through intentional goal setting",
                study: [
                    "Goal setting frameworks",
                    "Reverse engineering goals"
                ],
                movie: "The Greatest Showman",
                movieReason: "Vision + execution - turning dreams into reality",
                activity: "3-year clarity document - write your future self's story",
                reflectionPrompt: "Where do you see yourself in 3 years? What needs to happen? What's your plan?",
                challenge: {
                    title: "3-Year Vision Blueprint & Action Plan",
                    description: "Create your 3-year vision: (1) Write a detailed letter from your future self (3 years from now), (2) Identify key milestones for each year, (3) List specific actions you'll take this year to move toward your vision, (4) Create a visual representation (vision board, timeline, infographic). Express this as a written blueprint, visual board, video, or creative presentation.",
                    submissionGuide: "How do I do this? Write a letter from your future self describing where you are in 3 years. Break it down into yearly milestones. Create a visual representation. Share your vision and your action plan.",
                    points: 150,
                    skills: ["Vision Planning", "Goal Setting", "Strategic Thinking"],
                    inspiration: "Your vision becomes your reality. Design it with intention."
                },
                badge: "Vision Queen",
                badgeDescription: "You've mapped your path to your future",
                emotionalHook: "The best time to plant a tree was 20 years ago. The second best time is now."
            }
        ]
    }
};

// User Progress Tracking
let userProgress = {
    currentWeek: 1,
    completedWeeks: [],
    totalPoints: 0,
    badges: [],
    challenges: {},
    reflections: {},
    focusSessions: [],
    skillIndex: {
        discipline: 0,
        skill: 0,
        consistency: 0,
        confidence: 0
    },
    portfolio: {
        projects: [],
        skills: [],
        achievements: []
    }
};

// Load User Progress
function loadUserProgress() {
    const saved = localStorage.getItem('queensProgress');
    if (saved) {
        userProgress = JSON.parse(saved);
    }
    
    // Ensure all required properties exist
    if (!userProgress.portfolio) {
        userProgress.portfolio = {
            projects: [],
            skills: [],
            achievements: []
        };
    }
    if (!userProgress.challenges) {
        userProgress.challenges = {};
    }
    if (!userProgress.reflections) {
        userProgress.reflections = {};
    }
    if (!userProgress.focusSessions) {
        userProgress.focusSessions = [];
    }
    if (!userProgress.skillIndex) {
        userProgress.skillIndex = {
            discipline: 0,
            skill: 0,
            consistency: 0,
            confidence: 0
        };
    }
    if (!userProgress.badges) {
        userProgress.badges = [];
    }
    if (!userProgress.completedWeeks) {
        userProgress.completedWeeks = [];
    }
    
    return userProgress;
}

// Save User Progress
function saveUserProgress() {
    localStorage.setItem('queensProgress', JSON.stringify(userProgress));
}

// Get Current Week Data
function getCurrentWeekData() {
    const allWeeks = [
        ...growthFramework.month1.weeks,
        ...growthFramework.month2.weeks,
        ...growthFramework.month3.weeks
    ];
    
    return allWeeks.find(w => w.week === userProgress.currentWeek) || allWeeks[0];
}

// Get Week Data (includes explainer video URL from Cloudinary config)
function getWeekData(weekNumber) {
    const allWeeks = [
        ...growthFramework.month1.weeks,
        ...growthFramework.month2.weeks,
        ...growthFramework.month3.weeks
    ];
    const week = allWeeks.find(w => w.week === weekNumber);
    if (!week) return null;
    const videoUrl = (EXPLAINER_VIDEO_URLS && EXPLAINER_VIDEO_URLS[weekNumber]) ? (EXPLAINER_VIDEO_URLS[weekNumber] || '').trim() : '';
    const posterUrl = (EXPLAINER_VIDEO_POSTERS && EXPLAINER_VIDEO_POSTERS[weekNumber]) ? (EXPLAINER_VIDEO_POSTERS[weekNumber] || '').trim() : '';
    return {
        ...week,
        explainerVideoUrl: videoUrl,
        explainerPosterUrl: posterUrl
    };
}

// Build HTML for "Miss Jennifer Explains" video section (Cloudinary). Always visible – video or placeholder.
// Use in week-module and challenge page.
function getMissJenniferVideoSectionHTML(weekData) {
    if (!weekData) return '';
    const title = weekData.title || 'This Week\'s Topic';
    const w = weekData.week || 1;
    const hasVideo = weekData.explainerVideoUrl && weekData.explainerVideoUrl.trim();
    const safeUrl = hasVideo ? weekData.explainerVideoUrl.replace(/"/g, '&quot;') : '';
    const hasPoster = weekData.explainerPosterUrl && weekData.explainerPosterUrl.trim();
    const safePoster = hasPoster ? weekData.explainerPosterUrl.replace(/"/g, '&quot;') : '';

    if (hasVideo) {
        return `
        <section class="miss-jennifer-video-section">
            <div class="mj-video-header">
                <div class="mj-video-badge">
                    <i class="fas fa-crown"></i>
                    <span>Miss Jennifer Explains</span>
                </div>
                <h3 class="mj-video-title">${escapeHtml(title)}</h3>
                <p class="mj-video-subtitle">Watch the full explanation of this week's concept before you begin</p>
            </div>
            <div class="mj-video-wrapper">
                <div class="mj-video-inner">
                    <video class="mj-video-player" controls preload="metadata" playsinline ${safePoster ? `poster="${safePoster}"` : ''}>
                        <source src="${safeUrl}" type="video/mp4">
                        <p class="mj-video-fallback">Your browser does not support the video tag. <a href="${safeUrl}" target="_blank" rel="noopener">Open video in new tab</a>.</p>
                    </video>
                </div>
            </div>
            <div class="mj-video-footer">
                <i class="fas fa-user-circle"></i>
                <span>Miss Jennifer Ufedo Sunday – Program Director</span>
            </div>
        </section>
        `;
    }

    return `
        <section class="miss-jennifer-video-section mj-video-placeholder">
            <div class="mj-video-header">
                <div class="mj-video-badge">
                    <i class="fas fa-crown"></i>
                    <span>Miss Jennifer Explains</span>
                </div>
                <h3 class="mj-video-title">${escapeHtml(title)}</h3>
                <p class="mj-video-subtitle">Video section – add your Cloudinary link to show it here</p>
            </div>
            <div class="mj-video-placeholder-box">
                <div class="mj-video-placeholder-icon"><i class="fas fa-video"></i></div>
                <p>Add video URL in <code>growth-journey.js</code> → <code>EXPLAINER_VIDEO_URLS[${w}]</code></p>
                <p class="mj-video-placeholder-hint">Optional poster image: <code>EXPLAINER_VIDEO_POSTERS[${w}]</code></p>
            </div>
            <div class="mj-video-footer">
                <i class="fas fa-user-circle"></i>
                <span>Miss Jennifer Ufedo Sunday – Program Director</span>
            </div>
        </section>
    `;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Complete Week Challenge
function completeWeekChallenge(weekNumber, challengeData) {
    if (!userProgress.completedWeeks.includes(weekNumber)) {
        userProgress.completedWeeks.push(weekNumber);
        const pointsEarned = challengeData.points || challengeData.adjustedPoints || 50;
        userProgress.totalPoints += pointsEarned;
        
        // Initialize portfolio if it doesn't exist
        if (!userProgress.portfolio) {
            userProgress.portfolio = {
                projects: [],
                skills: [],
                achievements: []
            };
        }
        if (!userProgress.portfolio.projects) {
            userProgress.portfolio.projects = [];
        }
        
        // Update skill index
        userProgress.skillIndex.skill += pointsEarned;
        userProgress.skillIndex.consistency += 10;
        userProgress.skillIndex.discipline += 10;
        userProgress.skillIndex.confidence += 5;
        
        // Award badge
        const weekData = getWeekData(weekNumber);
        if (weekData && !userProgress.badges.includes(weekData.badge)) {
            userProgress.badges.push(weekData.badge);
        }
        
        // Update current week
        if (weekNumber < 12) {
            userProgress.currentWeek = weekNumber + 1;
        }
        
        // Save challenge data
        userProgress.challenges[weekNumber] = {
            completed: true,
            completedAt: new Date().toISOString(),
            points: pointsEarned,
            basePoints: challengeData.points || 50,
            adjustedPoints: challengeData.adjustedPoints || pointsEarned,
            skills: challengeData.skills || [],
            submission: challengeData.submission || {}
        };
        
        // Add to portfolio
        if (challengeData.submission && challengeData.submission.experienceDescription) {
            userProgress.portfolio.projects.push({
                week: weekNumber,
                title: weekData.challenge.title,
                description: challengeData.submission.experienceDescription.substring(0, 100) + '...',
                skills: challengeData.skills || [],
                completedAt: new Date().toISOString()
            });
        }
        
        saveUserProgress();
        return true;
    }
    return false;
}

// Save Reflection
function saveReflection(weekNumber, reflectionText) {
    userProgress.reflections[weekNumber] = {
        text: reflectionText,
        savedAt: new Date().toISOString()
    };
    saveUserProgress();
}

// Get Reflection
function getReflection(weekNumber) {
    return userProgress.reflections[weekNumber] || null;
}

// Track Focus Session
function trackFocusSession(weekNumber, duration, activity) {
    userProgress.focusSessions.push({
        week: weekNumber,
        duration: duration, // in minutes
        activity: activity,
        timestamp: new Date().toISOString()
    });
    saveUserProgress();
}

// Calculate Skill Index Score
function calculateSkillIndex() {
    const total = userProgress.skillIndex.discipline + 
                  userProgress.skillIndex.skill + 
                  userProgress.skillIndex.consistency + 
                  userProgress.skillIndex.confidence;
    
    return {
        total: total,
        discipline: userProgress.skillIndex.discipline,
        skill: userProgress.skillIndex.skill,
        consistency: userProgress.skillIndex.consistency,
        confidence: userProgress.skillIndex.confidence,
        percentage: Math.min(100, Math.round((total / 1200) * 100)) // Max 1200 points
    };
}

// Get Next Week
function getNextWeek() {
    if (userProgress.currentWeek < 12) {
        return userProgress.currentWeek + 1;
    }
    return null;
}

// Check if Week is Completed
function isWeekCompleted(weekNumber) {
    return userProgress.completedWeeks.includes(weekNumber);
}

// Get Progress Percentage
function getProgressPercentage() {
    return Math.round((userProgress.completedWeeks.length / 12) * 100);
}

// Generate Personalized Insight
function generatePersonalizedInsight() {
    const progress = getProgressPercentage();
    const skillIndex = calculateSkillIndex();
    const completedWeeks = userProgress.completedWeeks.length;
    
    let insight = "";
    
    if (completedWeeks === 0) {
        insight = "Your journey begins now. Every expert was once a beginner. Trust the process.";
    } else if (completedWeeks <= 4) {
        insight = "You're building your foundation. Small consistent actions create extraordinary results.";
    } else if (completedWeeks <= 8) {
        insight = "You're halfway there! Your growth is visible. Keep pushing forward.";
    } else if (completedWeeks < 12) {
        insight = "You're in the final stretch. The finish line is in sight. Finish strong.";
    } else {
        insight = "Congratulations! You've completed the journey. Now apply what you've learned.";
    }
    
    return insight;
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        growthFramework,
        userProgress,
        loadUserProgress,
        saveUserProgress,
        getCurrentWeekData,
        getWeekData,
        completeWeekChallenge,
        saveReflection,
        getReflection,
        trackFocusSession,
        calculateSkillIndex,
        getNextWeek,
        isWeekCompleted,
        getProgressPercentage,
        generatePersonalizedInsight
    };
}
