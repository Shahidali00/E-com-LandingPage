# Blusho E-commerce Website

A modern, responsive e-commerce website for Blusho cosmetics brand built with Next.js 14+, TypeScript, Tailwind CSS v4, and shadcn/ui components.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Features

- ✨ Pixel-perfect conversion from Figma design
- 🎨 Custom theme with Tailwind CSS v4
- 📱 Fully responsive design
- ⏱️ Dynamic countdown timer for sales
- 🛍️ Product cards with ratings and wishlist
- 📊 Dynamic JSON data loading
- 🎯 TypeScript for type safety
- 🚀 Next.js 14+ with App Router
- 🎨 shadcn/ui components

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Fonts:** League Spartan (Google Fonts)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles & theme
├── components/
│   ├── ui/                 # shadcn components
│   ├── icons/              # Custom icon components
│   ├── Header.tsx          # Site header
│   ├── Footer.tsx          # Site footer
│   ├── ProductCard.tsx     # Product card component
│   ├── CategoryCard.tsx    # Category card component
│   └── Countdown.tsx       # Countdown timer
├── lib/
│   ├── types.ts            # TypeScript types
│   ├── formatters.ts       # Data formatting utilities
│   ├── image-urls.ts       # Image URL mappings
│   └── utils.ts            # Utility functions
└── public/
    ├── data/               # JSON data files
    │   ├── site-config.json
    │   ├── products.json
    │   ├── categories.json
    │   ├── sale.json
    │   ├── testimonials.json
    │   └── blogs.json
    └── images/             # Static images
```

## Data Configuration

All dynamic data is stored in JSON files under `public/data/`:

### Products (`products.json`)
Contains product information including name, price, category, rating, and images.

### Categories (`categories.json`)
Defines product categories with images and product counts.

### Sale Data (`sale.json`)
Configures the sale section with:
- `discount`: Percentage off
- `endDate`: ISO date string for countdown timer
- `products`: Array of featured sale products

### Site Config (`site-config.json`)
Contains site-wide settings:
- Contact information
- Social media links
- Navigation menu items

### Testimonials (`testimonials.json`)
Customer reviews and testimonials.

### Blogs (`blogs.json`)
Blog post information.

## Customization

### Updating the Countdown Timer

Edit `public/data/sale.json`:

```json
{
  "discount": 50,
  "endDate": "2026-12-31T23:59:59.000Z",
  "products": [...]
}
```

### Changing Colors

Edit the color variables in `app/globals.css`:

```css
:root {
  --primary: #6b704f;
  --dark: #111111;
  --gray: #4b4b4b;
  /* ... */
}
```

### Adding Products

Add new products to `public/data/products.json`:

```json
{
  "id": "12",
  "name": "New Product",
  "category": "body_lotion",
  "price": 25.00,
  "rating": 5.00,
  "reviewCount": 10,
  "image": "https://..."
}
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Building for Production

```bash
npm run build
npm start
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## License

This project was created as part of a coding assignment.

## Credits

- Design: Original Figma design
- Images: Unsplash & Pexels
- Icons: Lucide React
- UI Components: shadcn/ui