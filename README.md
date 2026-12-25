# Movie Search App

A React app to search movies and save favorites, using the OMDb API.

🔗 **Live demo:** https://movie-app-pink-alpha.vercel.app/
![Movie app screenshot](public/screenshot.png)

## Features

- Search movies by title
- View movie details (plot, cast, rating)
- Add and remove favorites (saved in localStorage)
- Loading, error, and "no results" messages
- Responsive design with Tailwind CSS

## Built with

- React (Vite)
- React Router
- Context API
- Tailwind CSS
- OMDb API

## Run it locally

1. Clone the repo:
   ```bash
   git clone https://github.com/balarubanvs123-source/movie-app.git
   cd movie-app
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Get a free key at https://www.omdbapi.com/apikey.aspx
4. Create a `.env` file in the project root:
5. Start the app:
   ```bash
   npm run dev
   ```

## What I learned

- Fetching data with `useEffect` and `fetch`
- Sharing state with Context
- Routing with URL params
- Deploying with Vercel and environment variables