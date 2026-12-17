# Agriona Industries · Owner Discovery Form

Website Vision & Digital Strategy Assessment form with Gmail SMTP submission.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure Gmail SMTP credentials in `.env`:
   - `SMTP_USER`: Your Gmail address (e.g. `yourname@gmail.com`)
   - `SMTP_PASS`: Your 16-character Gmail App Password (generated from Google Account → Security → 2-Step Verification → App passwords)
   - `RECIPIENT_EMAIL`: Email address where form submissions should be delivered

3. Start the server:
   ```bash
   npm start
   ```

4. Open `http://localhost:3000` in your browser.

