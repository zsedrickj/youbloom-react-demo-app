# React Demo App – Technical Interview Task

A small React app with three pages: a phone-number login, a searchable user list and a user detail page. Data comes from [JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Setup

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # start the dev server, then open the URL it prints (usually http://localhost:5173)
npm test         # run the Jest + React Testing Library tests
npm run build    # production build into dist/
```

## How to use

1. **Login** – enter `+254712345678` (the mock valid number). The field is required and must start with a country code (`+`); other numbers show an error.
2. **Main page** – lists users from `/users`. Type in the search bar to filter by name, username, email or company as you type. Click a user to open their details.
3. **Detail page** – shows the user's contact info, address, company and posts (`/users/:id/posts`), with a link back to the list.

The login is kept in `localStorage`, so a refresh keeps you signed in. Use **Log out** in the header to clear it.

## Tech choices

- React 19 with functional components and Hooks, built with Vite
- React Router for the three pages, with a protected route for pages that need login
- Context API (`AuthContext`) for login state
- A small `useFetch` hook that handles loading and error states
- Plain CSS, responsive down to phone width
- Jest + React Testing Library for tests

## Project structure

```
src/
  components/   Header, SearchBar, UserCard, Status (loading/error), ProtectedRoute
  context/      AuthContext – login state persisted in localStorage
  hooks/        useFetch – loading / error / data for API calls
  pages/        LoginPage, MainPage, DetailPage
  services/     api.js (JSONPlaceholder calls), auth.js (mock login + validation)
  utils/        filterUsers (search), person (initials, avatar colour, A–Z grouping)
  __tests__/    unit tests (validation, search) and component tests (login flow, search, error state)
```
