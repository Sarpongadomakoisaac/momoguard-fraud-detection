# MoMoGuard

A prototype Android app + backend for detecting suspicious and potentially fraudulent mobile money (MoMo) messages using **on-device machine learning** and **community-reported fraud patterns**.

MoMoGuard does **not** send your messages to any server.

## About

MoMoGuard is a research prototype built to help users in Ghana identify suspicious MoMo messages before they fall victim to fraud.

It combines:

* On-device machine learning for scam detection
* Rule-based checks for known fraud patterns
* Community-reported fraud numbers and messages

## How It Works

1.  A new MoMo SMS arrives on the phone
2.  MoMoGuard scans the message locally on the device
3.  It checks for scam keywords, fake sender names, and suspicious links
4.  It shows a risk score: **Safe / Suspicious / High Risk**
5.  The user can report the number to help protect others

## Repository Structure

- `android/` - Android app (Kotlin)
- `backend/` - Python backend for training and API
- `ml/` - Machine learning model and training code
- `data/` - Sample / synthetic data for testing

## Privacy

MoMoGuard is designed with privacy in mind:

* Messages are scanned on-device
* No messages are uploaded without your permission
* Reports only contain the sender number and message pattern, not your personal data

## Disclaimer

This is a prototype for learning and research. It does not guarantee detection of all fraud. Always verify suspicious messages with your network provider. Updated.
