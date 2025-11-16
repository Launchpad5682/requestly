# Local Development Setup Summary

This document summarizes all changes made to enable local development with Firebase emulators.

## 📋 Overview

The project has been configured to run locally with:
- Firebase Authentication Emulator
- BrowserStack integration disabled (to use Firebase auth)
- Premium features enabled automatically
- All necessary environment configurations

## 🔧 Configuration Files Created/Modified

### 1. **firebase.json** (Created)
**Location:** `/firebase.json`

Firebase emulator configuration - only Auth emulator is enabled:
```json
{
  "emulators": {
    "auth": {
      "port": 9099
    },
    "ui": {
      "enabled": true,
      "port": 4000
    }
  }
}
```

**Ports:**
- Auth Emulator: `localhost:9099`
- Emulator UI: `localhost:4000` (for managing test users)

### 2. **app/.env.dev-emulator** (Needs to be created)
**Location:** `/app/.env.dev-emulator`

Required environment variables for emulator mode:
```bash
VITE_REACT_APP_FIREBASE_API_KEY=demo-api-key
VITE_REACT_APP_FIREBASE_AUTH_DOMAIN=localhost
VITE_REACT_APP_FIREBASE_DATABASE_URL=http://localhost:9000?ns=demo-project
VITE_REACT_APP_FIREBASE_PROJECT_ID=demo-project
VITE_REACT_APP_FIREBASE_STORAGE_BUCKET=demo-project.appspot.com
VITE_REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
```

**Note:** These are dummy values - the app connects to local emulators, not real Firebase.

## 📝 Code Changes

### 3. **app/src/firebase.js** (Modified)
**Changes:**
- Connects to Firebase Auth emulator when `REACT_APP_ENV=EMULATOR`
- Connects to emulator only when running on `localhost` or `127.0.0.1`

**Key Code:**
```javascript
if (isEnvEmulator()) {
  if (window.location.host.includes("localhost") || window.location.host.includes("127.0.0.1")) {
    const auth = getAuth();
    connectAuthEmulator(auth, "http://localhost:9099");
    console.log("CONNECTED TO EMULATOR");
  }
}
```

### 4. **app/src/hooks/useIsBrowserStackIntegrationOn.ts** (Modified)
**Changes:**
- Disables BrowserStack OAuth integration for localhost
- Forces use of Firebase authentication instead

**Key Code:**
```typescript
export const useIsBrowserStackIntegrationOn = () => {
  // Disable BrowserStack integration for local development
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return false;
  }
  // ... rest of code
};
```

**Why:** Prevents 403 errors when clicking signup (BrowserStack OAuth requires backend server configuration)

### 5. **app/src/utils/PremiumUtils.js** (Modified)
**Changes:**
- Enables premium features automatically for localhost

**Key Code:**
```javascript
export const isPremiumUser = (userPlanDetails) => {
  // Enable premium features for local development
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return true;
  }
  // ... rest of premium check logic
};
```

### 6. **app/src/hooks/AuthHandler.ts** (Modified)
**Changes:**
- Sets Professional plan details for local development users
- Ensures premium status is enabled even when no Firestore subscription exists

**Key Code:**
```typescript
// Enable premium for local development
const isLocalDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const localPlanDetails = isLocalDev && !planDetails ? {
  planId: 'professional',
  status: 'active',
  planName: 'Professional',
  type: 'individual',
  subscription: {
    // ... subscription details
  },
} : planDetails;
```

## 🚀 How to Run

### Prerequisites
1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase (optional):
   ```bash
   firebase login
   ```

3. Create environment file:
   ```bash
   # Create app/.env.dev-emulator with the content shown above
   ```

### Running the Application

**Terminal 1 - Start Firebase Auth Emulator:**
```bash
firebase emulators:start --only auth
```

**Terminal 2 - Run the App:**
```bash
cd app
npm run emulated-dev
```

**Terminal 3 - Browser Extension Common (if needed):**
```bash
cd browser-extension/common
npm run watch
```

**Terminal 4 - Browser Extension MV3 (if needed):**
```bash
cd browser-extension/mv3
npm run watch
```

## ✅ What Works Now

1. **Authentication:**
   - Sign up/Sign in works with Firebase Auth emulator
   - No OAuth redirect errors
   - Test users can be created via Emulator UI at `http://localhost:4000`

2. **Premium Features:**
   - All premium features are automatically enabled
   - Professional plan status is set
   - No subscription limits

3. **Local Development:**
   - All changes only apply to `localhost`/`127.0.0.1`
   - Production behavior is unchanged
   - No real Firebase credentials needed

## 🎯 Key Features Enabled

- ✅ Firebase Authentication (local emulator)
- ✅ Premium features unlocked
- ✅ Professional plan status
- ✅ No BrowserStack OAuth redirects
- ✅ All premium functionality available

## 📍 Important URLs

- **App:** http://localhost:3000
- **Firebase Emulator UI:** http://localhost:4000
- **Auth Emulator:** http://localhost:9099

## 🔍 Troubleshooting

### Emulator won't start
- Check if Firebase CLI is installed: `firebase --version`
- Check if ports 9099 or 4000 are in use

### App not connecting to emulator
- Verify `REACT_APP_ENV=EMULATOR` is set (check console output)
- Ensure `.env.dev-emulator` file exists in `app/` directory
- Check browser console for "CONNECTED TO EMULATOR" message

### Premium features not working
- Restart the app after code changes
- Check browser console for any errors
- Verify you're accessing via `localhost` or `127.0.0.1`

## 📝 Notes

- All local development changes are scoped to `localhost`/`127.0.0.1`
- Production code remains unchanged
- Emulator data is in-memory by default (lost on restart)
- To persist emulator data, add `"emulatorDataDir": ".firebase/emulator-data"` to `firebase.json`

