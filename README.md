# Weather App

A modern, responsive weather application built with React, TypeScript, Vite, and Tailwind CSS 4. Features include real-time weather data, location management, detailed forecasts, and Progressive Web App (PWA) capabilities.

## ✨ Features

### Core Functionality
- **Current Weather**: Real-time weather conditions with detailed metrics
- **Hourly Forecast**: 24-hour detailed weather predictions
- **7-Day Forecast**: Extended weather outlook with daily summaries
- **Location Search**: Search and save weather for cities worldwide
- **Favorites Management**: Quick access to saved locations
- **Geolocation Support**: Auto-detect current location

### User Experience
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Dark Theme**: Modern dark UI following Cursor AI design system
- **Glass Morphism**: Beautiful translucent card effects with backdrop blur
- **Smooth Animations**: Subtle hover effects and transitions
- **Accessibility**: WCAG compliant with proper contrast ratios

### Progressive Web App
- **Offline Support**: Service worker with intelligent caching
- **App Installation**: Install as native app on devices
- **Background Sync**: Update weather data when connectivity returns
- **Push Notifications**: Weather alerts and daily forecast updates
- **App Shortcuts**: Quick access to key features

### Technical Features
- **TypeScript**: Full type safety and IntelliSense
- **State Management**: Zustand for efficient state handling
- **Local Storage**: Persistent user preferences and favorites
- **Mock API**: Realistic weather data simulation
- **Error Handling**: Graceful error states and recovery
- **Performance**: Optimized builds with code splitting

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
# Build the app
pnpm build

# Preview production build
pnpm preview
```

## 📱 Pages and Features

### Home/Dashboard (`/`)
- Current weather conditions for user's location
- Hourly forecast for next 24 hours
- 7-day weather outlook
- Weather details (UV index, humidity, wind, pressure)

### Search (`/search`)
- Search for cities worldwide
- View weather for search results
- Add locations to favorites
- Debounced search with loading states

### Location Detail (`/location/:id`)
- Detailed weather information for specific location
- Extended forecast data
- Comprehensive weather metrics
- Breadcrumb navigation

### Favorites (`/favorites`)
- Manage saved locations
- Quick weather comparison
- Easy removal of favorites
- Add new locations shortcut

### Settings (`/settings`)
- Temperature unit preferences (°C/°F)
- Notification settings
- Default location management
- Location permissions
- Data management options

## 🏗️ Architecture

### Project Structure
```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── layout/       # Navigation and layout
│   ├── modals/       # Modal dialogs
│   └── weather/      # Weather-specific components
├── pages/            # Route components
├── hooks/            # Custom React hooks
├── services/         # API and external services
├── store/            # State management
├── types/            # TypeScript definitions
└── utils/            # Helper functions and constants
```

### State Management
- **Zustand Store**: Centralized weather data and preferences
- **Local Storage**: Persistent data with automatic sync
- **Custom Hooks**: Encapsulated data fetching logic

### Design System
The app strictly follows the design specifications in `design.json`:
- **Colors**: Black background (#000000) with white/gray text hierarchy
- **Glass Effects**: Transparent overlays with backdrop blur
- **No Gradients**: Clean, minimal aesthetic (except for icon backgrounds)
- **Typography**: Modern font stack with proper sizing
- **Animations**: Subtle hover effects and transitions

## 🔧 Development

### Available Scripts
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint
- `pnpm type-check` - Run TypeScript checks

### Environment Variables
Create a `.env` file for configuration:
```env
VITE_API_BASE_URL=https://api.openweathermap.org/data/2.5
VITE_API_KEY=your_api_key_here
```

### Adding Real Weather Data
To integrate with a real weather API:

1. **Update Weather Service** (`src/services/weatherService.ts`)
   - Replace mock data with actual API calls
   - Add error handling for API failures
   - Implement rate limiting and caching

2. **Add Environment Variables**
   - API keys and base URLs
   - Feature flags for different environments

3. **Update Types** (`src/types/weather.ts`)
   - Match your API's data structure
   - Add any additional fields needed

## 📦 Build and Deployment

### Production Build
```bash
pnpm build
```
Generates optimized build in `dist/` directory.

### PWA Features
- Service worker automatically registered
- App manifest for installation
- Offline functionality with cache strategies
- Background sync for data updates

### Deployment Platforms
- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop `dist/` folder
- **GitHub Pages**: Use GitHub Actions workflow
- **Docker**: Container-ready build

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards
- Use TypeScript for all new code
- Follow the existing component patterns
- Add proper error handling
- Include responsive design considerations
- Test on multiple devices/browsers

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Design System**: Based on Cursor AI design specifications
- **Weather Icons**: Custom emoji-based weather representations
- **Fonts**: Inter and JetBrains Mono from Google Fonts
- **Framework**: React with Vite for fast development
- **Styling**: Tailwind CSS 4 for utility-first styling

## 🐛 Known Issues

- PWA icons need to be generated (currently using placeholder paths)
- Real weather API integration needed for production use
- Geolocation fallback needs improvement for denied permissions
- Some animations may need performance optimization on low-end devices

## 🚧 Future Enhancements

- [ ] Real weather API integration
- [ ] Weather radar maps
- [ ] Severe weather alerts system
- [ ] Weather charts and trends
- [ ] Multiple language support
- [ ] Weather widgets for home screen
- [ ] Social sharing features
- [ ] Weather photography integration
