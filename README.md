# RentalCar

RentalCar is a car rental web application. Visitors can browse a catalog of cars, filter it by brand, hourly price and mileage, open the full details of a car and send a booking request.

## Features

- **Home page** with a hero section and a "View Catalog" call to action.
- **Catalog** (`/catalog`) with filtering performed on the backend through query parameters:
  - brand (single choice),
  - maximum hourly price (single value),
  - mileage range: minimum, maximum or both.
- **Load More** pagination built with TanStack Query `useInfiniteQuery`. The active filters are kept when the next page is requested, the list is reset when the filters change, and the button disappears on the last page.
- **Read more** opens the car details page in a new browser tab.
- **Car details** (`/catalog/[carId]`) with the photo, description, rental conditions, specifications and features.
- **Booking form** with name and email validation. The request is sent to the backend and a success notification is shown.
- Loading skeletons and spinners, error and empty states, a custom 404 page.
- Metadata (title and description) for every page.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) and TypeScript
- [TanStack Query](https://tanstack.com/query) for data fetching and infinite loading
- Axios for HTTP requests
- CSS Modules for styling
- React Icons
- React Hot Toast for notifications
- ESLint and Prettier

## Getting started

Requirements: Node.js 20 or newer and npm.

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create the environment file (optional, the default value points to the public API):

   ```bash
   cp .env.example .env.local
   ```

   | Variable                   | Description                                                              |
   | -------------------------- | ------------------------------------------------------------------------ |
   | `NEXT_PUBLIC_API_BASE_URL` | Base URL of the backend. Defaults to `https://car-rental-api.goit.study` |

3. Start the development server and open [http://localhost:3000](http://localhost:3000):

   ```bash
   npm run dev
   ```

## Scripts

| Command                | Description                                  |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the development server                 |
| `npm run build`        | Create a production build                    |
| `npm run start`        | Run the production build                     |
| `npm run lint`         | Lint the code with ESLint                    |
| `npm run typecheck`    | Run the TypeScript compiler without emitting |
| `npm run format`       | Format the code with Prettier                |
| `npm run format:check` | Check the formatting with Prettier           |

## Backend API

The application uses the public REST API at `https://car-rental-api.goit.study`:

- `GET /cars` with `brand`, `price`, `minMileage`, `maxMileage`, `page` and `perPage`
- `GET /cars/filters`
- `GET /cars/{id}`
- `POST /cars/{carId}/booking-requests`

## Project structure

```text
src/
  app/            Routes, layouts, metadata and global styles
  components/     UI components grouped by feature
  lib/            API client, formatting and validation helpers
  types/          Shared TypeScript types
```

## Author

[smoligor](https://github.com/smoligor)
