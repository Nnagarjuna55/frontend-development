# Voice Agent Analytics Dashboard

A React + TypeScript dashboard for voice agent analytics with interactive charts and user data persistence.

## Features

- ✅ **Modern Design**: Similar styling to superbryn.com
- ✅ **Analytics Charts**: Call volume, response time, and satisfaction charts
- ✅ **Interactive Editing**: Users can customize chart data
- ✅ **Email Authentication**: Email-based user identification
- ✅ **Data Persistence**: Supabase integration for saving custom values
- ✅ **Overwrite Protection**: Shows previous data and asks to overwrite

## Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn
- Supabase account

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Create the required table (see Supabase Setup below)
   - Get your project URL and anon key

3. **Set Environment Variables**
   Create a `.env` file in the frontend directory:
   ```bash
   REACT_APP_SUPABASE_URL=https://your-project.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Start Development Server**
   ```bash
   npm start
   ```

5. **Open in Browser**
   Visit http://localhost:3000

## Supabase Setup

### 1. Create Database Table
In your Supabase project, go to SQL Editor and run:
```sql
CREATE TABLE user_analytics (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  callVolumeData JSONB,
  responseTimeData JSONB,
  satisfactionData JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. Get Credentials
- Go to Settings > API in your Supabase dashboard
- Copy the Project URL and anon key
- Add them to your `.env` file

## Chart Types

### Call Volume Trends
- **Type**: Line Chart
- **Data**: Monthly call volumes
- **Editable**: Yes - modify call volumes

### Response Time Analysis
- **Type**: Bar Chart
- **Data**: Daily average response times
- **Editable**: Yes - modify response time values

### Customer Satisfaction
- **Type**: Pie Chart
- **Data**: Satisfaction distribution percentages
- **Editable**: Yes - modify satisfaction percentages

## Usage

### 1. View Analytics
- Open the dashboard to see default analytics data
- Browse through different chart types
- View key performance indicators

### 2. Customize Data
- Click "Enter Email to Customize Data"
- Enter your email address
- Click "Edit Data" on any chart
- Modify the values as needed
- Save your changes

### 3. Data Persistence
- Your custom data is automatically saved to Supabase
- When you return, your previous data is loaded
- You can overwrite previous data or keep it

## Technical Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Recharts**: Beautiful, responsive charting library
- **Supabase**: Real-time database and authentication
- **CSS3**: Modern styling with gradients

## Available Scripts

- `npm start`: Start development server
- `npm build`: Build for production
- `npm test`: Run tests
- `npm eject`: Eject from Create React App

## Project Structure

```
src/
├── App.tsx              # Main application component
├── index.tsx            # Application entry point
├── index.css            # Global styles
└── supabase.ts          # Supabase client configuration
```

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on git push

### Netlify
1. Connect your GitHub repository to Netlify
2. Set environment variables in Netlify dashboard
3. Deploy automatically on git push

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
