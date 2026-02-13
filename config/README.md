# Configuration Directory

Place your Google Sheets API credentials file here.

## File Required

- `google-credentials.json` - Google Service Account credentials

## How to Get Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable "Google Sheets API"
4. Create Service Account credentials
5. Download JSON file
6. Rename to `google-credentials.json`
7. Place in this directory

## Security Note

**DO NOT** commit credentials to git. Add to `.gitignore`:

```
config/google-credentials.json
```
