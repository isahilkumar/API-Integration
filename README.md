# React API Integration Project

A Single Page Application (SPA) built with React, React Router, and React Bootstrap showcasing integration with multiple live APIs (OpenWeather, Fake Store, TheMealDB).

## Features

- **React Router Navigation** (Home, About, Contact, Services)
- **OpenWeather API:** Search worldwide weather safely.
- **Fake Store API:** Browse mock e-commerce products with filtering/search.
- **TheMealDB API:** Find and view detailed food recipes.
- **Responsive Layout:** Powered by React Bootstrap and custom CSS.
- **Form Validation:** Contact form state management natively handled.

## Technologies Used

- React 18 (Vite)
- React Router DOM
- Axios
- React Bootstrap & Bootstrap 5

## Setup and Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Add your OpenWeather API Key:
   - Open `src/pages/Weather.jsx` and replace `YOUR_API_KEY` with your actual OpenWeatherMap API key.
4. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment Instructions (Vercel / Netlify)

1. Push your code to a GitHub repository.
2. Sign up/Log in to [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
3. Import your GitHub repository.
4. Set the Build Command to `npm run build` and Output Directory to `dist`.
5. Click **Deploy**. Your live link will be generated in minutes!
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
