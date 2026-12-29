# MoMoGuard

An AI-powered mobile web application (PWA) for detecting Mobile Money fraud and SMS phishing in Ghana.

Live app: https://sarpongadomakoisaac.github.io/momoguard-fraud-detection/

## About
MoMoGuard helps users in Ghana check suspicious MoMo SMS messages before they fall victim to fraud. It can be installed on a phone like a mobile app.

## How It Works
1. User pastes a suspicious SMS into the app
2. User selects network: MTN, Telecel, or AT
3. App checks for scam keywords, fake links, PIN/OTP requests, and sender name
4. AI model on the server predicts fraud probability
5. App shows risk score, highlighted danger words, and a deep scan report
6. User can report the fraud message to help protect others

## Technologies
- HTML, CSS, JavaScript (frontend PWA)
- Python machine learning model (backend)
- Render (AI server hosting)
- Firebase Firestore (fraud reports storage)
- GitHub Pages (app hosting)

## Features
- SMS phishing detection with risk score
- Sender verification
- Highlighted danger words
- Voice alert
- Fraud reporting
- Installable on phone (PWA)

## Privacy
Messages pasted for scanning are sent to the AI server for prediction. Fraud reports are stored in Firebase only when the user taps the report button. Do not paste your MoMo PIN.

## Disclaimer
This is a student research prototype for learning. It does not guarantee detection of all fraud. Always verify suspicious messages with your network provider.
