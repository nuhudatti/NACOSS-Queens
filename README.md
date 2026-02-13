# Identity Matrix – NACOSS Queens Assessment System

A professional, academic self-awareness assessment platform designed for NACOSS Queens program. This system provides comprehensive personality analysis through an interactive quiz interface with real-time analytics and leaderboard functionality.

## Features

### Core Assessment System
- **Interactive Assessment**: 15 carefully crafted self-awareness questions
- **Personality Classification**: 5 distinct identity archetypes based on psychological patterns
- **Real-time Analytics**: Comprehensive dashboard with statistics and insights
- **Competitive Ranking**: Leaderboard system for academic engagement
- **Google Forms Integration**: Automatic submission to Google Forms for data collection
  - **Separate Forms**: Two distinct Google Forms - one for Identity Matrix Assessment, one for Challenge Submissions
  - **Setup Guides**: See `GOOGLE_FORM_SETUP.md` (for assessment) and `CHALLENGE_FORM_SETUP.md` (for challenges)
- **Entry Number Tracking**: Required field for participant identification

### Growth Journey System (NEW)
- **12-Week Framework Integration**: Complete alignment with NACOSS Queens curriculum
- **Weekly Tech Challenges**: Practical coding projects aligned with weekly themes
- **Skill Index Tracking**: Four-dimensional growth tracking (Discipline, Skill, Consistency, Confidence)
- **Badge System**: 12 unique badges earned through weekly completion
- **Points System**: Gamified learning with points for each challenge
- **Progress Visualization**: Real-time progress tracking and journey mapping
- **Portfolio Building**: Each challenge builds toward a complete portfolio

### Technical Features
- **Professional Design**: Clean, academic-focused interface suitable for institutional use
- **Static Deployment**: Fully functional static site ready for GitHub Pages
- **Data Export**: CSV export functionality for analysis
- **LocalStorage Persistence**: Client-side data storage for offline functionality

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Icons**: Font Awesome 6.5.1
- **Fonts**: Inter, Crimson Text (Google Fonts)
- **Storage**: LocalStorage (client-side data persistence)
- **Deployment**: GitHub Pages compatible

## Project Structure

```
nacoss-queens-identity-matrix/
├── public/                 # Main application files
│   ├── index.html          # Landing page
│   ├── quiz.html           # Assessment interface
│   ├── results.html        # Results display
│   ├── styles.css          # Main stylesheet
│   ├── app.js              # Quiz data and core logic
│   ├── quiz.js             # Quiz functionality
│   └── results.js          # Results display logic
├── admin/                  # Admin dashboard
│   ├── index.html          # Dashboard interface
│   ├── admin-styles.css    # Dashboard styles
│   └── admin.js            # Dashboard logic
└── README.md               # Documentation
```

## Deployment to GitHub Pages

### Method 1: Automatic Deployment

1. Push code to GitHub repository
2. Go to repository Settings → Pages
3. Select source branch (main) and folder (public)
4. Save and wait for deployment

### Method 2: Manual Deployment

1. Clone repository
2. Navigate to `public` folder
3. Copy all files to repository root
4. Commit and push to GitHub
5. Enable GitHub Pages in repository settings

## Local Development

### Quick Start

1. Clone or download the repository
2. Open `public/index.html` in a web browser
3. No build process or server required

### Testing

- Open `public/index.html` for main application
- Open `admin/index.html` for admin dashboard
- All data persists in browser LocalStorage

## Identity Types

The assessment classifies participants into five distinct identity archetypes:

1. **The Focused Architect** (61-100 points)
   - Strategic, disciplined, purpose-driven individuals
   - Build life intentionally with systematic planning

2. **The Rising Leader** (51-60 points)
   - Natural leaders with empathy and strength
   - Inspire others through connection and motivation

3. **The Strategic Queen** (36-50 points)
   - Deep thinkers with quiet confidence
   - Analytical minds that observe before acting

4. **The Emotional Guardian** (21-35 points)
   - Emotionally intelligent with strong boundaries
   - Balance sensitivity with resilience

5. **The Silent Builder** (0-20 points)
   - Foundation builders on growth journey
   - Immense potential waiting to be unlocked

## Usage

### For Participants

1. Navigate to landing page
2. Click "Begin Assessment"
3. Enter participant information (including Entry Number)
4. Answer 15 questions (approximately 10 minutes)
5. View personalized results with identity type
6. **Start Your Growth Journey**: Access 12-week framework with weekly tech challenges
7. Complete weekly challenges to earn points and badges
8. Track progress through Skill Index Dashboard
9. Share results or view leaderboard

### Growth Journey Workflow

After completing the Identity Matrix assessment:

1. **View Results**: See your identity type and personalized insights
2. **Start Week 1 Challenge**: Begin with the first tech challenge
3. **Complete Weekly Tasks**: 
   - Study assigned materials
   - Watch recommended movie
   - Complete class activity
   - Build tech challenge project
4. **Earn Points & Badges**: Each completed challenge awards points and unlocks badges
5. **Track Progress**: Monitor your Skill Index across four dimensions
6. **Build Portfolio**: Each challenge contributes to your professional portfolio

### For Administrators

1. Access admin dashboard
2. View real-time statistics
3. Monitor leaderboard (Top 10)
4. Search and filter submissions
5. Export data to CSV

## Data Storage

- **Client-side**: All data stored in browser LocalStorage
- **Privacy**: No external servers or data transmission
- **Persistence**: Data persists across sessions per browser
- **Export**: CSV export available for external analysis

## Setup & Configuration

### Google Forms Setup

This system requires **TWO separate Google Forms**:

1. **Identity Matrix Assessment Form** (for quiz submissions)
   - See `GOOGLE_FORM_SETUP.md` for detailed instructions
   - Update `public/quiz.js` with your form URL and Entry IDs

2. **Challenge Submissions Form** (for weekly challenge submissions)
   - See `CHALLENGE_FORM_SETUP.md` for detailed instructions
   - Update `public/challenge-submit.js` with your form URL and Entry IDs

**Important**: Each form needs to be set up separately with their respective Entry IDs configured in the code.

### Quick Setup Steps

1. Create two Google Forms (one for assessment, one for challenges)
2. Add required fields to each form (see respective setup guides)
3. Get Entry IDs for each field (see setup guides)
4. Update code files with your form URLs and Entry IDs
5. Test submissions to verify data is being received

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Growth Journey Framework

The system includes a complete 12-week growth framework aligned with NACOSS Queens curriculum:

### Month 1: Internal Clarity
- Week 1: Temperament & Behavioral Patterns
- Week 2: Emotional Triggers & Reaction Control
- Week 3: Identity Engineering
- Week 4: Discipline & Delayed Gratification

### Month 2: Mental Strength & Social Intelligence
- Week 5: Growth vs Fixed Mindset
- Week 6: Emotional Intelligence in Tech Spaces
- Week 7: Social Dynamics & Visibility
- Week 8: Anti-Fragility

### Month 3: Strategic Positioning
- Week 9: Skill Stacking
- Week 10: Strategic Networking
- Week 11: Personal Branding
- Week 12: 3-Year Vision Blueprint

Each week includes:
- Study materials and resources
- Movie recommendation
- Class activity
- **Tech challenge** (HTML/CSS/JavaScript project)
- Points and badge rewards

## Customization

### Modifying Questions

Edit `public/app.js` → `quizData.questions` array:

```javascript
{
    id: 16,
    question: "Your question here?",
    options: [
        { text: "Option 1", score: 4 },
        { text: "Option 2", score: 3 },
        { text: "Option 3", score: 2 },
        { text: "Option 4", score: 1 }
    ]
}
```

### Adjusting Identity Types

Modify `public/app.js` → `queenTypes` object to change:
- Score ranges
- Descriptions
- Icons

### Styling

Edit `public/styles.css` to customize:
- Colors (CSS variables in `:root`)
- Typography
- Layout and spacing

### Modifying Growth Journey

Edit `public/growth-journey.js` → `growthFramework` object to:
- Change weekly themes
- Modify tech challenges
- Adjust point values
- Update badge names
- Customize skill index calculations

## License

MIT License - Free for academic and educational use.

## Credits

Developed for **NACOSS Queens Program**  
Program Director: **Miss Jennifer Ufedo Sunday**

---

**"You don't need to become someone else. You need to understand yourself."**
