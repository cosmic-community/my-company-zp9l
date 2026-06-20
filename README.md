# AutoPilot Cars UK

![App Preview](https://imgix.cosmicjs.com/c7f526b0-6ca2-11f1-a7b1-a329933c1eaf-autopilot-photo-1492562080023-ab3db95bfbce-1781958182015.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, lead-generating website for a London-based used car dealership specialising in quality vehicles under £10,000 — built to promote across the whole UK and capture maximum leads. Powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🚗 **Car Inventory** — Browse a responsive grid of cars with full details (make, model, year, mileage, fuel type, transmission, price)
- ⭐ **Featured Deals** — Highlighted hot deals to drive conversions
- 👥 **Meet the Team** — Showcase team members with photos, roles and contact details
- 💬 **Customer Testimonials** — Build trust with star-rated reviews from happy buyers across the UK
- 📩 **Lead Capture Form** — A prominent enquiry form designed to generate maximum leads
- 📱 **Fully Responsive** — Mobile-first design that looks great on every device
- ⚡ **SEO Optimised** — Server-rendered pages for fast load times and search visibility

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a3685d45b2ac5cef3df985f&clone_repository=6a3686d05b2ac5cef3df988f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a company website with services, team members, and testimonials.
>
> User instructions: I have a company which is selling cars in UK under the budget of £10,000 in London.Promote my company in all over UK to get maximum leads"

### Code Generation Prompt

> Build a Next.js application for a company website called "My Company". The content is managed in Cosmic CMS with the following object types: cars, team-members, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: I have a company which is selling cars in UK under the budget of £10,000 in London.Promote my company in all over UK to get maximum leads

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (or Node.js 18+)
- A Cosmic account with a bucket containing `cars`, `team-members` and `testimonials` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (these are provided automatically when deploying via Cosmic):

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all cars with depth for connected objects
const response = await cosmic.objects
  .find({ type: 'cars' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const cars = response.objects

// Fetch a single car by slug
const { object: car } = await cosmic.objects
  .findOne({ type: 'cars', slug: 'my-car-slug' })
  .depth(1)
```

## Cosmic CMS Integration

This app reads content directly from your Cosmic bucket:

- **Cars** (`cars`) — title, description, price, make, model, year, mileage, fuel_type, transmission, featured_image, gallery, featured_deal
- **Team Members** (`team-members`) — name, role, bio, photo, email, phone
- **Testimonials** (`testimonials`) — customer_name, location, quote, rating, car_purchased, photo

Read more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — Import the repository and add your environment variables in the dashboard
- **Netlify** — Connect your repo and configure environment variables

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in your hosting platform's environment variable settings.
<!-- README_END -->