# TinDog Landing Page

> A modern, responsive, and animated landing page for **TinDog** — the dating app for dog lovers where you meet the person *and* their pup.

## Overview

This repository contains the static front-end code for the TinDog marketing website. It is designed to be fast, responsive, and highly interactive, providing users with a premium experience before they even download the app.

### Key Features
- **Responsive Design:** Optimized for seamless viewing across all devices (mobile, tablet, desktop).
- **Modern UI Aesthetics:** Features glassmorphism, dynamic scrolling, animated elements, and soft shadows matching the TinDog Design System.
- **Interactive Elements:** Magnetic CTA buttons, dynamic scroll progress, scroll reveals, and micro-animations to engage users.
- **Micro-apps Embedded:** Contains logic for the internal *Likes* screen interactive flow (`likes_app.jsx`), allowing users to simulate the app experience right from the browser.

## Tech Stack
- **HTML5:** Semantic structure and content.
- **CSS3:** Vanilla CSS leveraging CSS Variables (custom properties) and modern layout techniques (CSS Grid, Flexbox).
- **JavaScript (Vanilla):** For scroll listeners, animations, intersection observers, and UI toggles.
- **React (Standalone):** JSX components (`likes_app.jsx`, `likes_data.jsx`, `likes_screen.jsx`) injected locally to showcase complex UI within the static page.

## How to Run Locally

Since this project consists of static files, it does not require a complex build process like Webpack or Vite. 

To view the landing page in your browser, you can start a simple local static server:

**Using Node.js (`npx serve`):**
```bash
npx serve
```

**Using Python:**
```bash
python3 -m http.server
```

Once the server is running, navigate to `http://localhost:3000` (for Node) or `http://localhost:8000` (for Python) in your browser.

## File Structure

```
├── index.html                   # Main entry point and layout
├── assets/                      # SVGs, images, styling, and design system files
│   ├── colors_and_type.css      # Core tokens (colors, radii, typography, elevations)
│   ├── ui_styles.css            # Styles for embedded React experiences 
│   ├── logo.svg                 # TinDog static logo
│   └── animated_logo.svg        # TinDog animated wordmark
├── likes_app.jsx                # React App entry for the "Likes" preview widget
├── likes_data.jsx               # Mock data for the "Likes" simulator
└── likes_screen.jsx             # UI component for "Likes" simulator
```

## Contributing

1. Create a specific branch for your feature or fix.
2. Ensure you refer to `colors_and_type.css` for any styling additions to stay aligned with the Design System.
3. Test layout integrity on both mobile and desktop breakpoints before committing.
