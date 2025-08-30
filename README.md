# UniLoc

A React Native app built with Expo for location services and user authentication.

## Features

- User authentication with Firebase
- Real-time location tracking
- User data persistence
- Email validation
- Clean and modern UI

## Setup Instructions

### Prerequisites

- Node.js (version 18.18+ recommended)
- npm or yarn
- Expo CLI
- Firebase project with Authentication and Realtime Database enabled

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd UniLoc
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure the app:
   ```bash
   cp app.json.example app.json
   ```

4. Edit `app.json` and replace `YOUR_GOOGLE_MAPS_API_KEY_HERE` with your actual Google Maps API key.

5. Configure Firebase:
   - Create a new Firebase project at https://console.firebase.google.com/
   - Enable Authentication (Email/Password)
   - Enable Realtime Database
   - Copy your Firebase configuration to `src/api/firebaseConfig.js`

### Running the App

1. Start the development server:
   ```bash
   npx expo start
   ```

2. Use the Expo Go app on your mobile device to scan the QR code, or run on an emulator.

## Configuration Files

- `app.json` - Contains sensitive configuration data (API keys, etc.) and is not tracked by Git
- `app.json.example` - Template file showing the required structure
- `src/api/firebaseConfig.js` - Firebase configuration

## Important Notes

- The `app.json` file contains sensitive API keys and should never be committed to version control
- Make sure to set up your own Google Maps API key for location services
- Configure Firebase Authentication and Realtime Database before running the app

## Project Structure

```
src/
├── api/
│   └── firebaseConfig.js    # Firebase configuration
├── components/              # Reusable UI components
└── pages/
    ├── Home/               # Home screen with location services
    └── Login/              # Authentication screen
```

## Dependencies

- React Native / Expo
- Firebase (Auth + Realtime Database)
- Expo Location
- React Navigation

## License

[Your License Here]
