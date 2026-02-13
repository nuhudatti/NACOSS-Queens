// Navigation function
function startChallenge() {
    window.location.href = 'quiz.html';
}

function goToDashboard() {
    window.location.href = 'dashboard.html';
}

// Store quiz data
const quizData = {
    questions: [
        {
            id: 1,
            question: "When stressed, I usually:",
            options: [
                { text: "Overthink everything", score: 3 },
                { text: "Withdraw quietly", score: 2 },
                { text: "Talk to someone immediately", score: 4 },
                { text: "Act like I don't care", score: 1 }
            ]
        },
        {
            id: 2,
            question: "When I see another girl succeed, I:",
            options: [
                { text: "Feel inspired", score: 4 },
                { text: "Feel pressured", score: 2 },
                { text: "Compare myself", score: 1 },
                { text: "Pretend it doesn't matter", score: 2 }
            ]
        },
        {
            id: 3,
            question: "When I'm ignored in a room:",
            options: [
                { text: "Stay quiet", score: 2 },
                { text: "Try to prove myself", score: 3 },
                { text: "Observe and analyze", score: 4 },
                { text: "Feel uncomfortable", score: 1 }
            ]
        },
        {
            id: 4,
            question: "When someone copies my style or idea:",
            options: [
                { text: "Feel flattered", score: 4 },
                { text: "Get annoyed but stay quiet", score: 2 },
                { text: "Confront them directly", score: 3 },
                { text: "Change my style immediately", score: 1 }
            ]
        },
        {
            id: 5,
            question: "My biggest fear is:",
            options: [
                { text: "Being alone", score: 2 },
                { text: "Not being good enough", score: 1 },
                { text: "Missing opportunities", score: 4 },
                { text: "What others think of me", score: 2 }
            ]
        },
        {
            id: 6,
            question: "When I make a mistake:",
            options: [
                { text: "Beat myself up for days", score: 1 },
                { text: "Learn from it quickly", score: 4 },
                { text: "Blame external factors", score: 2 },
                { text: "Ask for help immediately", score: 3 }
            ]
        },
        {
            id: 7,
            question: "In group projects, I usually:",
            options: [
                { text: "Take the lead", score: 4 },
                { text: "Support quietly", score: 3 },
                { text: "Wait for instructions", score: 2 },
                { text: "Avoid responsibility", score: 1 }
            ]
        },
        {
            id: 8,
            question: "When someone gives me feedback:",
            options: [
                { text: "Take it personally", score: 1 },
                { text: "Listen and reflect", score: 4 },
                { text: "Defend myself immediately", score: 2 },
                { text: "Ignore it", score: 1 }
            ]
        },
        {
            id: 9,
            question: "My energy comes from:",
            options: [
                { text: "Being around people", score: 3 },
                { text: "Quiet alone time", score: 3 },
                { text: "Achieving goals", score: 4 },
                { text: "Avoiding conflict", score: 1 }
            ]
        },
        {
            id: 10,
            question: "When I don't understand something:",
            options: [
                { text: "Pretend I do", score: 1 },
                { text: "Ask questions immediately", score: 4 },
                { text: "Research alone first", score: 3 },
                { text: "Give up", score: 1 }
            ]
        },
        {
            id: 11,
            question: "My reaction to trends:",
            options: [
                { text: "Follow immediately", score: 2 },
                { text: "Wait and see", score: 3 },
                { text: "Create my own style", score: 4 },
                { text: "Ignore completely", score: 2 }
            ]
        },
        {
            id: 12,
            question: "When I need to say 'no':",
            options: [
                { text: "Say it confidently", score: 4 },
                { text: "Make excuses instead", score: 1 },
                { text: "Say yes but resent it", score: 1 },
                { text: "Avoid the situation", score: 2 }
            ]
        },
        {
            id: 13,
            question: "My ideal learning environment:",
            options: [
                { text: "Quiet and focused", score: 3 },
                { text: "Collaborative and interactive", score: 4 },
                { text: "Competitive", score: 3 },
                { text: "No pressure", score: 2 }
            ]
        },
        {
            id: 14,
            question: "When I see someone struggling:",
            options: [
                { text: "Help immediately", score: 4 },
                { text: "Wait to be asked", score: 3 },
                { text: "Ignore it", score: 1 },
                { text: "Feel overwhelmed", score: 2 }
            ]
        },
        {
            id: 15,
            question: "Who am I when nobody is watching?",
            options: [
                { text: "The same person", score: 4 },
                { text: "More relaxed", score: 3 },
                { text: "More creative", score: 4 },
                { text: "Completely different", score: 1 }
            ]
        }
    ]
};

// Queen Type Classifications
const queenTypes = {
    'The Focused Architect': {
        range: [61, 100],
        description: "You are strategic, disciplined, and purpose-driven. You build your life intentionally, one decision at a time. You don't need validation—you create your own path. Your ability to focus deeply and execute systematically sets you apart. You understand that excellence comes from consistent effort and thoughtful planning.",
        icon: 'fa-building'
    },
    'The Rising Leader': {
        range: [51, 60],
        description: "You inspire others naturally. You lead with empathy and strength. You're not afraid to take charge, but you do it with grace and wisdom. Your ability to connect with people and motivate them toward common goals makes you a natural leader. You balance assertiveness with understanding.",
        icon: 'fa-star'
    },
    'The Strategic Queen': {
        range: [36, 50],
        description: "You think deeply and act wisely. You observe before you speak. Your quiet confidence is your superpower. You build empires in silence. Your analytical mind and ability to see patterns others miss gives you a unique advantage. You prefer substance over show.",
        icon: 'fa-chess'
    },
    'The Emotional Guardian': {
        range: [21, 35],
        description: "You feel deeply and care genuinely. You protect your energy and set boundaries. You're learning that sensitivity is strength, not weakness. Your emotional intelligence allows you to understand others and yourself on a profound level. You're building resilience while maintaining your authentic self.",
        icon: 'fa-shield-alt'
    },
    'The Silent Builder': {
        range: [0, 20],
        description: "You're discovering yourself. You're building your foundation. Every step forward counts. Your journey is just beginning, and that's beautiful. You have immense potential that's waiting to be unlocked. Focus on self-awareness and intentional growth.",
        icon: 'fa-seedling'
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { quizData, queenTypes };
}
