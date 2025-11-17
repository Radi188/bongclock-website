# BongClock Website

A modern company website built with Next.js, featuring animations, SEO optimization, and a beautiful UI.

## 🚀 Features

- **Next.js 16** with App Router and TypeScript
- **Tailwind CSS 4** for styling
- **Framer Motion** for smooth animations
- **SEO Optimized** with next-seo and next-sitemap
- **Dark Mode** support
- **Responsive Design** for all devices

## 📦 Installed Dependencies

- `next` - React framework
- `react` & `react-dom` - React library
- `framer-motion` - Animation library
- `next-seo` - SEO optimization
- `next-sitemap` - Automatic sitemap generation
- `tailwindcss` - Utility-first CSS framework

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun

### Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

Build the production version:

```bash
npm run build
```

This will automatically generate the sitemap after building.

### Start Production Server

```bash
npm start
```

## 📁 Project Structure

```
bongclock-website/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with SEO metadata
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── AnimatedSection.tsx   # Animated section wrapper
│   └── AnimatedButton.tsx    # Animated button component
├── lib/                   # Utility files
│   └── seo.config.ts      # SEO configuration
├── public/                # Static assets
├── next.config.ts         # Next.js configuration
├── next-sitemap.config.js # Sitemap configuration
└── package.json           # Dependencies and scripts
```

## 🎨 Components

### AnimatedSection

A wrapper component that adds fade-in and slide-up animations:

```tsx
import { AnimatedSection } from '@/components/AnimatedSection';

<AnimatedSection delay={0.2}>
  <h1>Your Content</h1>
</AnimatedSection>
```

### AnimatedButton

An animated button with hover and tap effects:

```tsx
import { AnimatedButton } from '@/components/AnimatedButton';

<AnimatedButton href="#contact" variant="primary">
  Get Started
</AnimatedButton>
```

## 🔍 SEO Configuration

SEO is configured in `lib/seo.config.ts`. Update the following:

- Site title and description
- Open Graph images
- Twitter handle
- Site URL

Set the `NEXT_PUBLIC_SITE_URL` environment variable for production:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
SITE_URL=https://yourdomain.com
```

The sitemap will be automatically generated on build.

## 🎭 Animations

Animations are powered by Framer Motion. Components use:
- Fade-in effects
- Slide-up animations
- Hover and tap interactions
- Scroll-triggered animations

## 📝 Customization

1. **Update SEO**: Edit `lib/seo.config.ts`
2. **Change Colors**: Modify `app/globals.css` and Tailwind classes
3. **Add Pages**: Create new files in `app/` directory
4. **Custom Components**: Add to `components/` directory

## 🚢 Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Add environment variables (NEXT_PUBLIC_SITE_URL, SITE_URL)
4. Deploy!

### Other Platforms

This Next.js app can be deployed on any platform that supports Node.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Next SEO Documentation](https://github.com/garmeeh/next-seo)

## 📄 License

This project is private and proprietary.
