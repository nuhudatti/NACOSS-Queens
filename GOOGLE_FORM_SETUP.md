# Google Forms Integration Setup Guide

## Step-by-Step Instructions

### Step 1: Create Your Google Form

1. Go to [Google Forms](https://forms.google.com)
2. Click **"+ Blank"** to create a new form
3. Name it: **"NACOSS Queens Identity Matrix Submissions"**

### Step 2: Add Form Fields

Add the following fields in this exact order:

1. **Full Name** (Short answer, Required)
2. **Department** (Short answer, Required)
3. **Level** (Short answer, Required)
4. **Entry Number** (Short answer, Required)
5. **Total Score** (Short answer, Required)
7. **Identity Type** (Short answer, Required)
8. **All Answers** (Paragraph, Required)
9. **Submission Date** (Short answer, Required)

### Step 3: Get Form Field IDs

1. In your Google Form, click **"Send"** button (top right)
2. Click the **"Link"** icon
3. Check **"Shorten URL"** (optional)
4. Copy the form URL
5. The URL looks like: `https://docs.google.com/forms/d/e/FORM_ID/viewform`

### Step 4: Get Entry Field IDs

1. Open your form in **Edit** mode
2. Right-click on the form page → **"Inspect"** or press `F12`
3. Click on the first question field
4. In the HTML, look for `name="entry.XXXXXXXXX"` where XXXXXXXXX is a number
5. Note down each field's entry ID:
   - Full Name: `entry.XXXXXXXXX`
   - Department: `entry.XXXXXXXXX`
   - Level: `entry.XXXXXXXXX`
   - Entry Number: `entry.XXXXXXXXX`
   - Total Score: `entry.XXXXXXXXX`
   - Identity Type: `entry.XXXXXXXXX`
   - All Answers: `entry.XXXXXXXXX`
   - Submission Date: `entry.XXXXXXXXX`

### Step 5: Update the Code

1. Open `public/quiz.js`
2. Find the function `submitToGoogleForm()`
3. Replace `YOUR_GOOGLE_FORM_URL_HERE` with your form URL
4. Replace all `entry.XXXXXXXXX` with your actual entry IDs

Example:
```javascript
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform';

formData.append('entry.123456789', data.name);        // Full Name
formData.append('entry.987654321', data.department);  // Department
formData.append('entry.111222333', data.level);       // Level
formData.append('entry.444555666', data.entryNumber); // Entry Number
formData.append('entry.123123123', data.totalScore);  // Total Score
formData.append('entry.456456456', data.queenType);   // Identity Type
formData.append('entry.789789789', answersText);      // All Answers
formData.append('entry.321321321', new Date().toLocaleString()); // Date
```

### Step 6: Test Submission

1. Open your assessment page
2. Fill in all fields including Entry Number
3. Complete the quiz
4. Submit
5. Check your Google Form responses to verify data is being received

## Alternative: Use Google Forms Pre-filled URL Method

If the above method doesn't work, use this alternative:

### Method 2: Pre-filled URL

1. In Google Forms, create a pre-filled form link
2. Use URL parameters to submit data
3. Update `submitToGoogleForm()` function:

```javascript
async function submitToGoogleForm(data) {
    const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform';
    
    const answersText = data.answers.map((ans, idx) => 
        `Q${idx + 1}: ${ans.question}\nAnswer: ${ans.selectedText} (Score: ${ans.score})`
    ).join('\n\n');
    
    const params = new URLSearchParams({
        'entry.123456789': data.name,
        'entry.987654321': data.department,
        'entry.111222333': data.level,
        'entry.444555666': data.entryNumber,
        'entry.123123123': data.totalScore,
        'entry.456456456': data.queenType,
        'entry.789789789': answersText,
        'entry.321321321': new Date().toLocaleString()
    });
    
    const prefillUrl = `${GOOGLE_FORM_URL}?${params.toString()}`;
    
    // Open in hidden iframe
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = prefillUrl;
    document.body.appendChild(iframe);
    
    // Submit form after load
    setTimeout(() => {
        iframe.contentWindow.document.querySelector('form').submit();
        iframe.remove();
    }, 1000);
    
    return true;
}
```

## Troubleshooting

### Data Not Appearing in Google Form

1. **Check Entry IDs**: Make sure all entry IDs match your form fields
2. **Check Form URL**: Verify the form URL is correct
3. **Check Browser Console**: Look for errors in browser developer tools
4. **CORS Issues**: Google Forms may block direct submissions. Use iframe method instead.

### Form Submission Fails

1. Use the iframe method (Method 2) instead
2. Or redirect user to pre-filled form URL
3. User can manually submit the form

### Entry IDs Not Found

1. Use browser developer tools (F12)
2. Inspect form elements
3. Look for `name` attribute in input fields
4. Entry IDs are usually 9-digit numbers

## Quick Setup Checklist

- [ ] Google Form created with all required fields
- [ ] Form URL copied
- [ ] Entry IDs collected for each field
- [ ] Code updated in `quiz.js`
- [ ] Test submission completed
- [ ] Data verified in Google Form responses

---

**Note**: Due to browser security (CORS), direct form submission may not always work. The system will still save data locally and show results even if Google Form submission fails.
