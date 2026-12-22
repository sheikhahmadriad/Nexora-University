# Nexora University Student Portal

A responsive student login and dashboard built with plain HTML, CSS and JavaScript. Nexora University is fictional.

## Features
- Animated neural network background
- Student ID validation, show password, Caps Lock warning, lockout after 5 failed tries
- Dashboard with classes, deadlines and course progress
- "Nova" assistant (rule-based, not a real AI model)

## Run it
Open `index.html`, or run `python -m http.server 8000` and visit http://localhost:8000

## Demo account
| Student ID | Password |
|---|---|
| NU-2026-0001 | Nova@2026 |

## Structure
    index.html    (home page)
    portal.html   (student sign in)
    images/
    css/home.css
    css/style.css
    js/app.js

## Security notice
This is a front-end demo. Credentials are visible in the source, so never use real ones.
For production, add server-side authentication, hashed passwords (Argon2 or bcrypt), HTTPS,
secure HttpOnly session cookies and server-side rate limiting.

## License
MIT
