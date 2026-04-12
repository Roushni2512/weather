# Weather App

A real-time weather application built with React that displays current weather information based on your location with an option to search for weather in other cities.

## Features

- **Live Location Weather**: Automatically detects your current location and displays real-time weather data
- **Dual Panel Display**: 
  - Left panel shows your current location weather with date/time
  - Right panel shows your location weather with search functionality
- **Search Functionality**: Search weather for any city worldwide
- **Weather Details**: Displays temperature, humidity, visibility, and wind speed
- **Live Clock**: Shows current time with real-time updates
- **Weather Icons**: Animated weather icons for different conditions (clouds, rain, snow, etc.)
- **Background Slideshow**: Beautiful rotating background images that change every 10 seconds with smooth transitions

## Technologies Used

### Frontend Framework
- **React** (v16.13.1) - JavaScript library for building user interfaces
- **React DOM** (v16.13.1) - React package for DOM rendering

### Weather & Location
- **OpenWeather API** - Real-time weather data for any location worldwide
- **Geolocation API** - Browser's native geolocation for automatic location detection
- **Axios** (v0.19.2) - HTTP client for API calls

### UI Components & Libraries
- **React Animated Weather** (v4.0.1) - Animated weather icons
- **React Live Clock** (v4.0.5) - Live clock display with real-time updates
- **React Geolocated** (v3.0.1) - Geolocation wrapper for React
- **Skycons** (v1.0.0) - Beautiful weather icon library

### Build & Development
- **React Scripts** (v3.4.1) - Build scripts and configuration for Create React App
- **Babel** - JavaScript compiler for modern syntax support

## How It Works

### 1. **Location Detection**
- When the app loads, it requests permission to access your device's location
- Uses the browser's Geolocation API to get your latitude and longitude
- Automatically fetches weather data for your current location

### 2. **Weather Data Fetching**
- Sends latitude and longitude to OpenWeather API
- Receives real-time weather information including:
  - Temperature (Celsius)
  - Weather condition (Clear, Cloudy, Rainy, etc.)
  - Humidity percentage
  - Visibility in kilometers
  - Wind speed in Km/h
  - Country and city name

### 3. **Data Display**
- **Left Panel**: Displays your current location weather with live clock and date
- **Right Panel**: Shows the same live location data by default with a search bar
- Weather icons animate based on current conditions
- Temperature updates every 10 minutes automatically

### 4. **Search Feature**
- Enter any city name in the search bar on the right panel
- Press Enter or click the search icon
- App fetches and displays weather for the searched city
- Compare your location weather with any city worldwide

### 5. **Background Slideshow**
- Beautiful rotating background images that automatically change every 10 seconds
- Smooth 1.5-second fade-in transitions between images
- Uses high-quality images from Unsplash (themes: sunsets, mountains, clouds, lightning, rain, beaches, etc.)
- Images are preloaded on app startup for seamless transitions
- No blank spaces or loading delays between slides
- Provides an immersive weather app experience

## Installation

### Prerequisites
- Node.js (v12 or higher)
- npm (comes with Node.js)

### Setup

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

The app will open in your browser at `http://localhost:3000/`

**Note**: The app uses OpenSSL legacy provider mode. If you encounter crypto errors, set:
```bash
$env:NODE_OPTIONS = "--openssl-legacy-provider"
```

## API Configuration

The app uses OpenWeather API. Your API key is stored in `src/apiKeys.js`:

```javascript
module.exports = {
  key: "your-api-key-here",
  base: "https://api.openweathermap.org/data/2.5/",
};
```

To get your own API key:
1. Visit [OpenWeather](https://openweathermap.org/)
2. Sign up for a free account
3. Generate an API key
4. Update the `key` value in `src/apiKeys.js`

## File Structure

```
src/
├── App.js              - Main app component
├── currentLocation.js  - Current location weather component
├── forcast.js          - Search and forecast panel component
├── apiKeys.js          - API configuration
├── App.css             - Main styling
└── images/             - Weather icon assets
```

## Browser Permissions

The app requires:
- **Geolocation**: To detect your current location for weather data
- **Internet**: To fetch weather data from OpenWeather API

Allow location access when prompted by your browser for the app to work properly.

## License

MIT License - 2026
