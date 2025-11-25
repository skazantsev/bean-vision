# ☕ Coffee Order App

A modern coffee ordering application for browsing the menu, customizing your order, and checking out with ease.

## Features

- **Menu Browsing** — Browse coffee drinks by category (espresso, latte, cappuccino, iced, specialty)
- **Shopping Cart** — Add items, adjust quantities, and checkout
- **Order Management** — View order history and track order details
- **Authentication** — User sign-up and sign-in via Supabase

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS, shadcn/ui, Radix UI
- **State:** React Context, TanStack Query
- **Backend:** Supabase (Auth, Database)
- **Routing:** React Router v6

## Getting Started

### Prerequisites

- Node.js LTS
- npm or bun

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Add your Supabase credentials to .env
```

### Development

```sh
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Project Structure

```
src/
├── components/    # Reusable UI components
├── contexts/      # React Context providers (Auth, Cart, Stock)
├── data/          # Static data (coffee menu)
├── hooks/         # Custom React hooks
├── pages/         # Route pages
├── types/         # TypeScript types
└── integrations/  # Supabase client setup
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Home page |
| `/menu` | Coffee menu |
| `/cart` | Shopping cart |
| `/orders` | Order history |
| `/order/:id` | Order details |
| `/stock` | Stock management |
| `/signin` | Sign in |
| `/signup` | Sign up |
