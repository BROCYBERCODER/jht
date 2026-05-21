## JANNAT AIR SOLUTION - E-Commerce Platform

**Project**: JANNAT AIR SOLUTION - Hybrid E-Commerce Platform
**Tech Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS, Node.js
**Status**: ✅ Ready for Development

## Quick Start

### Installation
- Dependencies installed via `npm install --legacy-peer-deps`
- Environment: Node.js v22.22.0, npm v11.7.0

### Development
```bash
npm run dev        # Start development server on http://localhost:3000
npm run build      # Build production bundle
npm start          # Run production server
npm run lint       # Run ESLint
npm run type-check # Check TypeScript types
```

### Environment Setup
1. Copy `.env.local.example` to `.env.local`
2. Update with your credentials:
   - `NEXT_PUBLIC_API_URL`: Backend API URL
   - `NEXT_PUBLIC_RAZORPAY_KEY`: Razorpay public key
   - `DATABASE_URL`: PostgreSQL connection string (when backend is ready)

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page with sections
│   ├── shop/page.tsx      # Product catalog
│   ├── services/page.tsx  # Services overview
│   ├── contact/page.tsx   # Contact form
│   ├── login/page.tsx     # Authentication
│   ├── cart/page.tsx      # Shopping cart
│   ├── bulk-order/page.tsx # Bulk order requests
│   └── layout.tsx         # Root layout
│
├── components/
│   ├── layout/            # Header, Footer
│   └── sections/          # Homepage sections
│
└── globals.css            # Global styles & utilities
```

## Current Features

### Implemented ✅
- Responsive homepage with hero, categories, featured products
- Product catalog with filtering
- Service pages (installation, repair, AMC, emergency)
- Contact form
- Shopping cart placeholder
- Login/Register pages
- Bulk order inquiry system
- Brand color scheme (crimson red #DC143C, navy blue #003366)
- Mobile-first responsive design
- Professional footer with contact information

### Styling
- Tailwind CSS for utility-first styling
- Custom color variables in theme
- Reusable component classes (.btn-primary, .card, .input-field)
- Responsive breakpoints (md: 768px, lg: 1024px)

## Next Steps

### Backend Development
- [ ] Create Express/Node.js API server
- [ ] Set up PostgreSQL database
- [ ] Implement JWT authentication
- [ ] Create API endpoints for products, orders, quotes, services
- [ ] Setup Razorpay payment integration
- [ ] Email/SMS notifications system

### Frontend Enhancements
- [ ] Product detail pages with specifications
- [ ] Shopping cart with local storage
- [ ] Checkout process with Razorpay
- [ ] User dashboard (profile, orders, addresses)
- [ ] Admin dashboard (inventory, orders, quotes, reports)
- [ ] Service booking calendar
- [ ] Advanced product search and filtering

### Features to Add
- [ ] WhatsApp integration via API
- [ ] Real-time notifications (Toast alerts)
- [ ] Invoice generation and PDF download
- [ ] Multi-language support
- [ ] SEO optimization (meta tags, structured data)
- [ ] Image optimization with Cloudinary
- [ ] Analytics integration

## Available Pages

| Route | Status | Purpose |
|-------|--------|---------|
| `/` | ✅ Complete | Homepage with all sections |
| `/shop` | ✅ Complete | Product listing with filters |
| `/services` | ✅ Complete | Services overview |
| `/contact` | ✅ Complete | Contact form |
| `/login` | ✅ Complete | Authentication UI |
| `/cart` | ⚠️ Placeholder | Shopping cart |
| `/bulk-order` | ✅ Complete | Bulk inquiry form |

## Key Files to Update

1. **Environment Variables** (`.env.local`)
   - Add API URLs and keys

2. **next.config.ts**
   - Update image domains when using real CDN
   - Add API route configuration

3. **Component Styling**
   - Update placeholder emojis with real product images
   - Connect API endpoints when backend is ready

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Component names should be PascalCase
- Use "use client" directive for interactive components
- Implement error boundaries for sections

### API Integration
- Use axios with interceptors for requests
- Implement proper error handling
- Cache data using React Query or SWR (to be added)

### Performance
- Optimize images with Next.js Image component
- Implement lazy loading for sections
- Use dynamic imports for heavy components
- Enable ISR (Incremental Static Regeneration) for product pages

## Contact Information

- **Company**: JANNAT AIR SOLUTION
- **Phone**: +91 8696777888
- **Email**: jannatairsolution001@gmail.com
- **GST**: 08AASF1792L1ZL
- **Address**: B-1, B-2, Basement, Hotel Vijay Niwas, Sansar Chandra Road, Jaipur 302001

## Deployment

### Production Build
```bash
npm run build
npm start
```

### Hosting Options
- **Frontend**: Vercel (recommended for Next.js)
- **Backend**: Railway, Render, or AWS
- **Database**: PostgreSQL on Heroku, AWS RDS, or local
- **Storage**: Cloudinary for images

## Troubleshooting

### Build Errors
- Clear `.next` folder: `Remove-Item .next -Recurse -Force`
- Rebuild: `npm run build`

### Port Already in Use
- Change port: `npm run dev -- -p 3001`

### Environment Variable Issues
- Restart dev server after updating `.env.local`
- Ensure NEXT_PUBLIC_ prefix for client-side variables

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [React Icons](https://react-icons.github.io/react-icons/)

**Last Updated**: April 19, 2026
**Maintained By**: Development Team
