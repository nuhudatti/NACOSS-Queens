# Miss Jennifer Explainer Videos – Cloudinary Setup

Each week can have a **Miss Jennifer Explains** video that introduces the topic. Videos are loaded from **Cloudinary** so you can host them once and reuse the links.

---

## 1. Upload videos to Cloudinary

1. Go to [Cloudinary](https://cloudinary.com) and sign in (or create an account).
2. In the **Media Library**, click **Upload** and upload your video file (MP4 recommended).
3. After upload, open the asset and copy the **Video URL** (e.g. `https://res.cloudinary.com/your-cloud-name/video/upload/v1234567890/folder/week1.mp4`).

---

## 2. Add the URL in the project

1. Open **`public/growth-journey.js`**.
2. Find the **`EXPLAINER_VIDEO_URLS`** object at the top (after the first comment block).
3. Paste the Cloudinary **Video URL** for each week you have a video:

```javascript
const EXPLAINER_VIDEO_URLS = {
    1: 'https://res.cloudinary.com/YOUR_CLOUD/video/upload/v123/week1.mp4',   // Temperament & Behavioral Patterns
    2: 'https://res.cloudinary.com/YOUR_CLOUD/video/upload/v123/week2.mp4',   // Emotional Triggers
    // ... add more weeks
    12: ''   // Leave empty if no video for that week
};
```

4. Save the file. Leave a week as `''` if you don’t have a video for it; that week will not show the video section.

---

## 3. Where the video appears

- **Week Module** (`week-module.html?week=N`): The “Miss Jennifer Explains” block appears after the emotional hook and before Study/Movie/Activity.
- **Challenge page** (`challenge.html?week=N`): The same block appears at the top of the challenge, after the header.

---

## 4. Optional: poster image

You can use a poster (thumbnail) for the video by adding a **poster URL** in Cloudinary and then updating the video tag in code to use a `poster` attribute (e.g. a Cloudinary image URL). The current setup works without a poster.

---

## 5. Cloudinary URL formats

- **Direct MP4**: `https://res.cloudinary.com/<cloud_name>/video/upload/<version>/<public_id>.mp4`  
  Use this in `EXPLAINER_VIDEO_URLS`; the site uses the native HTML5 `<video>` player.
- You can add transformations in the URL (e.g. quality, format) in the Cloudinary dashboard or in the URL; the player will use the URL you paste.

---

## Summary

1. Upload each explainer video to Cloudinary.
2. Copy each video’s URL into **`public/growth-journey.js`** in **`EXPLAINER_VIDEO_URLS`** for the matching week.
3. The “Miss Jennifer Explains” section will show automatically on the week module and challenge pages for that week.
