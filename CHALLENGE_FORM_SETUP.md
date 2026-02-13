# Google Form Setup for Challenge Submissions

This guide will help you create a Google Form specifically for tracking challenge submissions from the 12-Week Growth Journey, aligned with Miss Jennifer's framework.

---

## Step 1: Create a New Google Form

1. Go to [Google Forms](https://forms.google.com)
2. Click **"+ Blank"** to create a new form
3. Name it: **"NACOSS Queens - Challenge Submissions"**

---

## Step 2: Add Required Fields

Add the following fields in this exact order (only essential data):

### Field 1: Full Name
- **Type**: Short answer
- **Question**: "Full Name"
- **Required**: Yes
- **Note**: Copy the Entry ID (see Step 3)

### Field 2: Entry Number / Registration Number
- **Type**: Short answer
- **Question**: "Entry Number / Registration Number"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 3: Department
- **Type**: Short answer
- **Question**: "Department"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 4: Level
- **Type**: Short answer
- **Question**: "Level"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 5: Week Number
- **Type**: Short answer
- **Question**: "Week Number"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 6: Challenge Title
- **Type**: Short answer
- **Question**: "Challenge Title"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 7: Experience & Reflection
- **Type**: Paragraph
- **Question**: "Experience & Reflection"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 8: Completeness Score
- **Type**: Short answer
- **Question**: "Self-Assessment: Completeness (1-5)"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 9: Reflection Depth Score
- **Type**: Short answer
- **Question**: "Self-Assessment: Reflection Depth (1-5)"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 10: Learning Score
- **Type**: Short answer
- **Question**: "Self-Assessment: Learning (1-5)"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 11: Adjusted Points
- **Type**: Short answer
- **Question**: "Points Earned"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 12: Badge Earned
- **Type**: Short answer
- **Question**: "Badge Earned"
- **Required**: Yes
- **Note**: Copy the Entry ID

### Field 13: Submission Timestamp
- **Type**: Short answer
- **Question**: "Submission Date & Time"
- **Required**: Yes
- **Note**: Copy the Entry ID

---

## Step 3: Get Entry IDs

For each field you created:

1. Right-click on the field/question
2. Select **"Inspect"** or **"Inspect Element"**
3. Look for `name="entry.XXXXXXXXX"` in the HTML
4. Copy the number after `entry.` (e.g., `entry.1234567890` → Entry ID is `entry.1234567890`)

**OR** use this easier method:

1. Click the **"Send"** button (top right)
2. Click the **"<>"** (link icon)
3. Check **"Shorten URL"** if you want
4. Look at the URL - it contains the form ID
5. For individual field IDs, right-click each field → Inspect → find `name="entry.XXXXXXXXX"`

---

## Step 4: Update challenge-submit.js

Open `public/challenge-submit.js` and find the `submitChallengeToGoogleForm` function (around line 318).

Update these values:

```javascript
const GOOGLE_FORM_URL = 'YOUR_NEW_CHALLENGE_FORM_URL_HERE';

const FORM_ENTRY_IDS = {
    name: 'entry.XXXXXXXXX',              // Field 1: Full Name
    entryNumber: 'entry.XXXXXXXXX',       // Field 2: Entry Number
    department: 'entry.XXXXXXXXX',        // Field 3: Department
    level: 'entry.XXXXXXXXX',             // Field 4: Level
    week: 'entry.XXXXXXXXX',              // Field 5: Week Number
    challengeTitle: 'entry.XXXXXXXXX',    // Field 6: Challenge Title
    experienceDescription: 'entry.XXXXXXXXX', // Field 7: Experience & Reflection
    completeness: 'entry.XXXXXXXXX',      // Field 8: Completeness Score
    reflectionDepth: 'entry.XXXXXXXXX',   // Field 9: Reflection Depth Score
    learning: 'entry.XXXXXXXXX',          // Field 10: Learning Score
    adjustedPoints: 'entry.XXXXXXXXX',    // Field 11: Points Earned
    badge: 'entry.XXXXXXXXX',            // Field 12: Badge Earned
    timestamp: 'entry.XXXXXXXXX'         // Field 13: Submission Timestamp
};
```

Replace all `entry.XXXXXXXXX` with your actual Entry IDs from Step 3.

---

## Step 5: Test the Form

1. Open your challenge submission page
2. Fill out a test challenge submission
3. Submit it
4. Check your Google Form responses to verify the data was received correctly

---

## Step 6: Link Google Sheet (Optional but Recommended)

1. In your Google Form, click the **"Responses"** tab
2. Click the **Google Sheets icon** (green spreadsheet icon)
3. Choose **"Create a new spreadsheet"** or **"Select existing spreadsheet"**
4. Click **"Create"** or **"Select"**

Now all challenge submissions will automatically appear in a Google Sheet for easy review and analysis.

---

## Quick Reference: Field Mapping

| Field Name | Entry ID Variable | Description |
|------------|------------------|-------------|
| Full Name | `name` | Student's full name |
| Entry Number | `entryNumber` | Registration/entry number |
| Department | `department` | Student's department |
| Level | `level` | Student's level |
| Week Number | `week` | Week 1-12 |
| Challenge Title | `challengeTitle` | Name of the challenge |
| Experience & Reflection | `experienceDescription` | Student's experience and reflection |
| Completeness Score | `completeness` | Self-assessment 1-5 |
| Reflection Depth Score | `reflectionDepth` | Self-assessment 1-5 |
| Learning Score | `learning` | Self-assessment 1-5 |
| Points Earned | `adjustedPoints` | Points after self-assessment |
| Badge Earned | `badge` | Badge name |
| Timestamp | `timestamp` | Submission date/time |

---

## Troubleshooting

### Form not receiving data?
- Check that Entry IDs are correct
- Verify the form URL is correct (should end with `/viewform`)
- Make sure all required fields are marked as required in Google Form

### Data appears in wrong fields?
- Double-check Entry IDs match the correct fields
- Verify field order matches the order in your form

### Need help finding Entry IDs?
1. Open Google Form in edit mode
2. Right-click on a field
3. Select "Inspect"
4. Look for `name="entry.XXXXXXXXX"`
5. The number after `entry.` is your Entry ID

---

## Example Entry ID Format

Entry IDs look like this:
- `entry.1234567890`
- `entry.9876543210`
- `entry.5555555555`

They are always in the format: `entry.` followed by 10 digits.

---

## Next Steps

After setting up your form:
1. Update `challenge-submit.js` with your form URL and Entry IDs
2. Test with a sample submission
3. Verify data appears correctly in Google Sheets
4. Share the form with students (they won't need to fill it manually - it's automated!)

---

**Note**: Students don't need to manually fill this form. The system automatically submits their challenge data when they complete a challenge submission in the web app.

**Important**: This form collects only essential data aligned with Miss Jennifer's framework - focusing on experiences, reflections, and growth, not technical projects.
