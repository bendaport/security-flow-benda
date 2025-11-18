# Architecture Flow Visualization

Interactive architecture visualization for ZeroPort Admin Panel BMC system.

## Features

- 🎨 Modern React/Next.js application with TypeScript
- 📊 Interactive architecture diagrams
- 🔄 Step-by-step user creation flow visualization
- 💾 Database schema documentation
- 🔌 Complete API endpoint reference
- 🎮 Interactive demo simulation
- ✨ Smooth animations with Framer Motion

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:3001`

### Build

```bash
npm run build
npm start
```

## Deployment

This project is ready to be deployed as a webapp. Here are the recommended deployment options:

### Option 1: Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications:

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect Next.js and configure the project
   - Click "Deploy"

Your app will be live at a URL like `https://your-project.vercel.app`

### Option 2: Deploy to Netlify

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign in with your GitHub account
   - Click "New site from Git"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"

### Option 3: Deploy to Other Platforms

This Next.js app can also be deployed to:
- **Railway** - Connect your GitHub repo
- **Render** - Connect your GitHub repo
- **AWS Amplify** - Connect your GitHub repo
- **Any Node.js hosting** - Run `npm run build` and `npm start`

## Project Structure

```
apps/architecture-flow/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx             # Main page with tabs
│   └── globals.css          # Global styles
├── components/
│   ├── Tabs.tsx             # Tab navigation component
│   ├── ComponentCard.tsx    # Reusable card component
│   ├── InfoBox.tsx          # Info/warning/success boxes
│   ├── FlowStep.tsx         # Step component for flows
│   ├── SchemaTable.tsx      # Database schema table
│   ├── APIEndpoint.tsx      # API endpoint display
│   ├── ArchitectureDiagram.tsx  # SVG architecture diagram
│   └── sections/
│       ├── Overview.tsx
│       ├── Architecture.tsx
│       ├── UserCreationFlow.tsx
│       ├── Databases.tsx
│       ├── APIs.tsx
│       └── InteractiveDemo.tsx
└── package.json
```

## Technologies

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **CSS Modules** - Styling

## Architecture Visualization

The application provides comprehensive visualization of:

1. **System Overview** - Components and databases
2. **Architecture Diagram** - Interactive SVG diagram
3. **User Creation Flow** - Step-by-step process
4. **Database Schemas** - All tables and fields
5. **API Endpoints** - Complete API reference
6. **Interactive Demo** - Simulated user creation flow

