# EnergyAccess - Affordable & Sustainable Energy Platform

A modern web platform promoting UN Sustainable Development Goal 7: Ensuring access to affordable, reliable, sustainable and modern energy for all.

## Tech Stack

- **Frontend Framework**: React.js with Vite
- **Styling**: Tailwind CSS
- **3D/Animations**: Three.js, Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Features

- 🌍 Interactive 3D energy globe visualization
- 📊 Real-time data visualizations and statistics
- 🎨 Modern, responsive design with smooth animations
- ♻️ Focus on renewable energy solutions
- 📱 Fully responsive (mobile, tablet, desktop)
- 🔗 Dynamic routing for solution details pages
- 📍 Nearby renewable energy installations display

## Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Problems.jsx
│   │   ├── ImpactStats.jsx
│   │   ├── Solutions.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   └── EnergyGlobe.jsx
│   ├── data/
│   │   └── energyData.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── SolutionDetails.jsx
│   ├── utils/
│   │   └── locationService.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── vite.config.js
```

## Routing Implementation

### Routes

The application uses React Router DOM with the following routes:

- **`/`** - Home page with all sections
- **`/solutions/:id`** - Dynamic solution details page

### Navigation Flow

1. User clicks "Learn More" on any solution card
2. Router navigates to `/solutions/{solutionId}`
3. SolutionDetails page loads with specific solution information
4. User can navigate back using the back button

### Solution IDs

Each solution has a unique ID for routing:

- `1` - Solar Energy
- `2` - Wind Energy
- `3` - Hydropower
- `4` - Smart Grid Technology
- `5` - EV Charging Infrastructure

Example URLs:
- `/solutions/1` - Solar Energy details
- `/solutions/2` - Wind Energy details
- `/solutions/3` - Hydropower details
- `/solutions/4` - Smart Grid Technology details
- `/solutions/5` - EV Charging Infrastructure details

## Solution Details Page Features

### Sections

1. **Hero Section**
   - Large banner image of the solution
   - Solution title and description
   - Smooth entrance animations

2. **Key Metrics**
   - Efficiency rating
   - Cost per watt
   - Lifespan information

3. **Detailed Information**
   - How the technology works
   - Why it's sustainable
   - Real-world applications

4. **Benefits Grid**
   - Visual display of key benefits
   - Animated cards with hover effects

5. **Nearby Installations**
   - Grid of nearby renewable energy projects
   - Images, distance, and capacity information
   - Filtered by solution type

6. **Call-to-Action**
   - Gradient background banner
   - Encourages user engagement
   - Link to SDG 7 information

## Data Structure

### Solution Object

```javascript
{
  id: 1,
  slug: 'solar',
  title: 'Solar Energy',
  description: 'Short description',
  icon: 'Sun',
  benefits: ['Clean', 'Abundant', 'Scalable'],
  image: 'image-url',
  detailedDescription: 'Detailed explanation',
  howItWorks: 'Technical explanation',
  whySustainable: 'Sustainability benefits',
  applications: ['App 1', 'App 2', ...],
  efficiency: '15-22%',
  costPerWatt: '$0.70-$1.00',
  lifespan: '25-30 years'
}
```

### Nearby Installation Object

```javascript
{
  id: 1,
  type: 'solar',
  name: 'Installation Name',
  distance: '12 km',
  location: 'Location Name',
  image: 'image-url',
  capacity: '50 MW'
}
```

## Location Service

The `locationService.js` utility provides:

- **getLocationService()** - Gets user's geolocation using Geolocation API
- **getNearbyInstallations()** - Filters installations by type
- **calculateDistance()** - Calculates distance between coordinates

## Animations

Uses Framer Motion for:

- Page entrance animations
- Card hover effects
- Section fade-in on scroll
- Button interactions
- Smooth transitions

## Responsive Design

Fully responsive across:

- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)
- Large screens (1280px+)

Uses Tailwind CSS responsive utilities for all breakpoints.

## Error Handling

- Solution not found page with redirect to home
- Graceful fallback for geolocation errors
- Default location fallback (New York)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Code splitting with React Router
- Image optimization with Unsplash URLs
- Lazy loading with Framer Motion
- Efficient re-renders with React hooks

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions, please open an issue on the repository.
