# ZeroPlate React Frontend

This frontend is based on the React component shared by your teammate, with API URL and key request paths adjusted to the FastAPI backend.

## Run it (Windows PowerShell)

Open a terminal in this `frontend` folder and run:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173).

## Backend must run separately

In another VS Code terminal, open the `backend` folder, activate its virtual environment and run:

```powershell
.\venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --reload
```

Backend Swagger: http://127.0.0.1:8000/docs

## Notes

- `src/App.css` is a starter stylesheet because the original App.css was not included in the message.
- The logo file was not provided. Put your team's logo at `public/logo.png`; until then, the browser will show a missing-image placeholder.
- The UI's meal forecast, NGO partner cards and impact numbers are intentionally placeholders until their live API data wiring is completed.
- The food-safety UI does not approve food. The backend requires an explicit human verification action before NGO matching or donation recording.
- The frontend currently posts meal opt-outs, surplus batches and staff verification to the corresponding backend routes.
