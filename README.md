# React Native CLI Assignment

This project is built with **React Native CLI** (not Expo).  
It was created as part of an assignment to demonstrate WebView integration, local notifications, and HLS video playback with custom controls.

---

## 🚀 Features
- **WebView Screen**
  - Loads a website inside the app.
  - Two buttons trigger different local notifications with a small delay.
  - Notification also fires automatically once the WebView finishes loading.
- **Notifications**
  - Implemented with `react-native-push-notification`.
  - Works on Android (with runtime POST_NOTIFICATIONS permission).
  - Tapping a notification navigates to the Video Player screen.
- **Video Player Screen**
  - Plays HLS stream:  
    `https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8`
  - Custom controls: play/pause, seek ±10s, mute/unmute, fullscreen.
  - Slider shows video progress with current time / total duration.
- **Custom Header**
  - Dark themed header that matches app style.
  - Back button (exits app if on WebView screen).
  - Notification icon on the right.

---

## 🛠 Tech Stack
- React Native CLI (`@react-native-community/cli`)
- React Navigation (stack)
- `react-native-webview`
- `react-native-push-notification`
- `react-native-video`
- `@react-native-community/slider`
- `lucide-react-native` + `react-native-svg` for icons

---

## ⚡ Getting Started

### 1. Install dependencies
```sh
npm install
