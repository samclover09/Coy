# Coy Discover — Mobile App

A cross-platform Expo / React Native companion for the Coy Discover website.

## Included

- Home dashboard with live discovery and mutual-match counts
- Discover feed backed by the existing Coy API
- Swipe right / tap heart to like; swipe left / tap X to pass
- Match celebration only when the server confirms a mutual like
- Matches screen shows mutual matches only
- Persistent swipes and matches shared with the website through the same backend
- Retry and empty states for network failures and exhausted feeds

## Run locally

1. Install Node.js (LTS) and Expo Go on your phone.
2. From this directory, run `npm install`.
3. Copy `.env.example` to `.env` if you want to override the API URL. The default points to the Coy production API.
4. Run `npx expo start` and scan the QR code with Expo Go.

For Android emulator testing, use `npm run android`. For iOS simulator testing, use `npm run ios` on macOS with Xcode installed.

## Build installable apps

Install EAS CLI, sign in to Expo, then run `eas build:configure`. Create Android and iOS builds with `eas build --platform android` and `eas build --platform ios`.

The app currently uses the same demo-user API identity as the website, matching the existing MVP behavior. Add real authentication and per-user API sessions before opening this to public users.


## EAS cloud builds

The profiles in `eas.json` are configured as follows:

- `preview`: Android APK for direct installation/testing.
- `production`: Android App Bundle for Google Play; iOS production build for App Store/TestFlight.
- `development`: internal Android APK with a development client.

Before building:

1. Create/sign in to an Expo account at https://expo.dev/.
2. Install the EAS CLI: `npm install -g eas-cli`.
3. From `mobile/`, run `eas login`.
4. Run `eas build:configure` and link this app to the Expo project created under your account. This writes the Expo project ID into `app.json`; commit that generated value.
5. Android: run `eas build --platform android --profile preview` to create an installable APK.
6. iOS: run `eas build --platform ios --profile production`. Apple Developer account/signing setup is required for TestFlight/App Store distribution.

Builds are not started automatically by this repository because Expo account authentication and project ownership must be provided by the app owner. Never commit Expo tokens, Apple certificates, or signing credentials.
