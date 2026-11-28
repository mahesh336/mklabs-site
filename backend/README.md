# MK LABS Folder Review API

Python API used by `pages/folder-review.html`.

## Run locally

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:GEMINI_API_KEY="your-key"
uvicorn main:app --reload --port 8000
```

The static site must be served by a reverse proxy that routes `/api/folder-review/*` to this service, or the `api()` function in `js/folder-review.js` must be configured with the Python service URL. Never put the Gemini key in browser code. Reviews remain in server memory for up to one hour; a server restart clears them. For production, add authentication, rate limits, persistent session storage, and set `ALLOWED_ORIGINS` to the website origin.
