# 🌤️ Modern Weather App

A beautiful, modern, and fully functional weather application built with **Next.js 14** and **Tailwind CSS**. Get real-time weather updates, hourly forecasts, and 7-day predictions for any city worldwide.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

- 🔍 **City Search** - Search weather by city name with instant results
- 📍 **Geolocation Support** - Automatically detect and display weather for your current location
- 🌡️ **Current Weather** - Real-time temperature, conditions, and weather icons
- 📊 **Detailed Metrics** - Humidity, wind speed, pressure, visibility, sunrise, and sunset times
- ⏰ **Hourly Forecast** - 24-hour weather predictions with horizontal scroll interface
- 📅 **7-Day Forecast** - Weekly weather outlook with min/max temperatures
- 🌓 **Dark/Light Mode** - Beautiful theme toggle with persistent preferences
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ⚡ **Fast & Smooth** - Built with Next.js 14 App Router for optimal performance
- 🎨 **Modern UI** - Clean, gradient-rich design with smooth animations

---

## 🛠️ Tech Stack

| Technology | Description |
|-----------|-------------|
| **Framework** | Next.js 14 (App Router) |
| **Styling** | Tailwind CSS |
| **Language** | JavaScript |
| **API** | OpenWeatherMap API |
| **Fonts** | Google Fonts (Outfit & Sora) |
| **Deployment** | Vercel |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/modern-weather-app.git
cd modern-weather-app
```

2. **Install dependencies**

```bash
npm install
```

3. **Run development server**

```bash
npm run dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
modern-weather-app/
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles and themes
│   │   ├── layout.js          # Root layout with metadata
│   │   └── page.js            # Main page component
│   ├── components/
│   │   ├── SearchBar.js       # City search component
│   │   ├── CurrentWeather.js  # Current weather display
│   │   ├── WeatherDetails.js  # Detailed weather metrics
│   │   ├── HourlyForecast.js  # 24-hour forecast
│   │   ├── DailyForecast.js   # 7-day forecast
│   │   └── ThemeToggle.js     # Dark/light mode toggle
│   ├── lib/
│   │   └── weatherApi.js      # Weather API functions
│   └── utils/
│       └── formatters.js      # Date/time formatting utilities
├── public/                    # Static assets
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.mjs         # PostCSS configuration
├── jsconfig.json              # Path aliases
└── next.config.mjs            # Next.js configuration
```

---

## 🔑 API Configuration

This project uses the **OpenWeatherMap API**. Your personal API key is already configured in the project.

The API key is located in `src/lib/weatherApi.js` and is ready to use immediately.

> **Note:** If you need to change the API key later, edit the `API_KEY` constant in `src/lib/weatherApi.js`.

---

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
npm run start
```

### Deploy to Vercel (Recommended)

#### Method 1: GitHub Integration

1. **Push to GitHub**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/modern-weather-app.git
git push -u origin main
```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js
   - Click "Deploy"

3. **Done!** 🎉 Your app is now live

#### Method 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. **Build the app**

```bash
npm run build
```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder
   - Or connect your GitHub repository

---

## 🎨 Customization

### Change Colors

Edit `src/app/globals.css`:

```css
:root {
  --accent-primary: #3b82f6;
  --accent-secondary: #8b5cf6;
}
```

### Change Fonts

Update the Google Fonts import in `src/app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap');
```

Then update `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['YourFont', 'system-ui', 'sans-serif'],
}
```

---

## 🎯 Key Features Explained

### 🔍 Search Functionality
- Auto-focus input on page load
- Search on button click or Enter key press
- Loading states during API fetch
- Validation for empty inputs

### 📍 Geolocation
- Requests browser location permission on first load
- Shows weather for current location if granted
- Defaults to Delhi, India if denied
- Graceful error handling

### 🌓 Theme Toggle
- Persists user preference in localStorage
- Smooth transitions between themes
- Respects system color scheme preference

### 📱 Responsive Design
- Mobile-first approach
- Optimized layouts for all screen sizes
- Touch-friendly UI elements

---

## 🔧 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from [Heroicons](https://heroicons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

## 📞 Support

If you have any questions or run into issues:

- 📧 Open an issue on GitHub
- 💬 Start a discussion
- ⭐ Star this repository if you find it helpful!

---

<div align="center">

**Made with ❤️ using Next.js and Tailwind CSS**

[⬆ Back to Top](#-modern-weather-app)

</div>
