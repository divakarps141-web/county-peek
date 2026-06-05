# CountryPeek - Part 1

A React + Vite application to explore countries around the world.

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── CountryCard.jsx
│   ├── FilterBar.jsx
│   └── Loader.jsx
├── context/
│   └── ThemeContext.jsx
├── hooks/
│   └── useCountries.js
├── pages/
│   ├── Home.jsx
│   ├── CountryPage.jsx
│   ├── Favourites.jsx
│   └── NotFound.jsx
├── store/
│   └── .gitkeep
├── styles/
│   ├── App.css
│   └── index.css
├── App.jsx
└── main.jsx
```

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

## Git Commands

### Initialize Repository (if not already done)
```bash
git init
git add .
git commit -m "Initial commit: CountryPeek Part 1"
```

### Push to Remote Repository
```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

### For Subsequent Commits
```bash
git add .
git commit -m "Your commit message"
git push
```

## Features Implemented (Part 1)

- ✅ React + Vite Setup
- ✅ React Router DOM Configuration
- ✅ Header Component with Navigation
- ✅ SearchBar Component with Controlled Input
- ✅ Home Page with Search Functionality
- ✅ Country Page Placeholder
- ✅ Favourites Page Placeholder
- ✅ 404 Not Found Page
- ✅ Responsive CSS Styling
- ✅ Theme Context Setup
- ✅ useCountries Hook for API Integration

## Technologies Used

- React 18.3.1
- Vite 5.1.2
- React Router DOM 6.23.1
- JavaScript (ES6+)
- CSS3 (Responsive Design)

## Next Steps (Part 2)

- Implement country search functionality
- Create country cards display
- Implement favourites feature
- Add theme toggle functionality
- Integrate REST Countries API
- Add filtering and sorting options

---

Built with React best practices and modern JavaScript standards.
