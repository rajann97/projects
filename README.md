# Rajan Portfolio — Flask Full-Stack Starter

## Included
- Responsive HTML5/CSS/JavaScript portfolio
- Dark/light theme saved in browser
- Mobile navigation and live local clock
- Flask contact form with validation and SQLite database
- Health endpoint at `/health`

## Run on Windows PC
1. Install Python 3.11+ and VS Code.
2. Open this project folder in VS Code.
3. Open Terminal: **Terminal → New Terminal**.
4. Create and activate a virtual environment:

   ```powershell
   py -m venv .venv
   .venv\\Scripts\\Activate.ps1
   ```

   If PowerShell blocks activation, use Command Prompt terminal and run:
   `.venv\\Scripts\\activate.bat`

5. Install packages:

   ```bash
   python -m pip install -r requirements.txt
   ```

6. Copy `.env.example` to `.env` and replace the secret key with a long random value.
7. Start the server:

   ```bash
   python app.py
   ```

8. Open `http://127.0.0.1:5000` in your browser.

This is a local development website on your PC. It becomes public only after deployment to a hosting service.

## Customize
- Edit your bio and project cards in `templates/index.html`.
- Replace social links with your actual profile URLs.
- Add your own project links and images.
- Change colors/layout in `static/css/style.css`.

## Important
The contact form saves messages to the local SQLite database `portfolio.db`. This starter does not yet email notifications or provide an admin dashboard. Before public deployment, set secure environment variables, use a production database such as PostgreSQL, and do not run Flask with `debug=True`.
