# Bilt 2.0 Card Comparison Calculator

A web application that compares the three Bilt 2.0 credit cards (Blue, Obsidian, and Palladium) to help users determine which card provides the best value based on their spending patterns.

## Features

- **Real-time calculations**: See card comparisons update as you enter your spending information
- **Comprehensive input fields**: Capture all relevant spending categories and preferences
- **Detailed breakdowns**: Expandable sections showing points earned, Bilt Cash sources, and value calculations
- **First year vs. ongoing**: Toggle between first-year (with sign-up bonuses) and ongoing annual calculations
- **Edge case handling**: Warnings for grocery spending caps and validation for card-specific requirements

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for modern, responsive styling
- Client-side calculations (no backend required)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to the URL shown in the terminal (typically `http://localhost:5173`)

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment

This project is configured for GitHub Pages deployment. The site will be automatically deployed when you push to the `main` branch.

### GitHub Pages Setup

1. Go to your repository settings on GitHub
2. Navigate to **Pages** in the left sidebar
3. Under **Source**, select **GitHub Actions**
4. The workflow will automatically build and deploy your site when you push to `main`

Your site will be available at: `https://bryanbest.github.io/Bilt2.0-Calc/`

### Manual Deployment

If you prefer to deploy manually:

1. Build the project: `npm run build`
2. Push the `dist` folder to the `gh-pages` branch (or use GitHub Pages settings to point to the `dist` folder)

## Card Comparison Details

The calculator compares three Bilt 2.0 cards:

- **Bilt Blue**: No annual fee card with 1X points on rent and everyday spend
- **Bilt Obsidian**: $95 annual fee, optimized for dining or grocery maximizers
- **Bilt Palladium**: $495 annual fee, premium card with 2X on everyday spend and exclusive benefits

## Calculation Methodology

### Points Value
- Calculated based on user-specified cents per point (default: 1.5 cpp)
- Accounts for all spending categories and partner multipliers

### Bilt Cash Value
- **Purchase-based**: 4% back on all non-rent/mortgage spending
- **Milestone-based**: $50 per 25,000 Bilt Points earned toward status
- **Annual credits**: Card-specific credits (Palladium: $200)
- **Sign-up bonuses**: First-year only bonuses

### Net Value
- Sum of points value, Bilt Cash, annual credits, sign-up bonuses, and optional benefit values
- Minus annual fee
- Results sorted to show the best value card first

## Notes

- Bilt Cash expires annually (except up to $100 rollover for Palladium)
- Obsidian grocery 3X points are capped at $25K/year
- Partner multipliers may vary by specific partner (shown as "X+")
- Calculations are estimates and actual rewards may vary
