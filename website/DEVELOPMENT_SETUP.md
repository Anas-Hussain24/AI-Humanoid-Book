# Docusaurus Development Server Setup Guide

## Issue Description
The Docusaurus development server was not starting properly on localhost:3000 with the error: "Something is already running on port 3000."

## Root Causes Identified
1. **Port Conflict**: Port 3000 was already in use by another process
2. **Missing Static Assets**: Required image files referenced in `docusaurus.config.ts` were missing from the `static/img` directory, causing a warning: "unable to locate 'D:/ai humanoid robotics/website/static/**/*' glob"

## Solution Implemented

### 1. Port Conflict Resolution
- Added multiple start scripts to `package.json` to allow different ports:
  - `"start": "docusaurus start --port 3001"` (default)
  - `"start:3000": "docusaurus start"` (original port)
  - `"start:3002": "docusaurus start --port 3002"` (alternative port)

### 2. Static Assets Creation
Created placeholder image files that are referenced in the Docusaurus configuration:
- `static/img/logo.svg` - Site logo
- `static/img/favicon.ico` - Browser favicon
- `static/img/docusaurus-social-card.jpg` - Social sharing image

### 3. Successful Startup
The development server now runs successfully on alternative ports (3001, 3002, etc.) and the static file warnings are resolved.

## How to Run the Development Server
```bash
# Using the default script (runs on port 3001)
npm start

# Or run on a specific port
npm run start:3002
# or
npx docusaurus start --port 3002
```

## Access the Site
After starting the server, access the site at:
- http://localhost:3001 (default with npm start)
- http://localhost:3002 (with npm run start:3002)

## Notes
- If you have other services running on ports 3000-3002, you can use any available port with: `npx docusaurus start --port <your-port>`
- The site is fully functional with proper navigation, dark mode, search functionality, and all 8 academic chapters