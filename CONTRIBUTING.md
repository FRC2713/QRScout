# Contributing to QRScout

Thanks for your interest in contributing to QRScout! This guide will help you get set up for local development.

## Prerequisites

- [Node.js](https://nodejs.org/) (24 LTS)
- npm (comes with Node.js)

## Local Development Setup

### 1. Clone the repository

```bash
git clone https://github.com/FRC2713/QRScout.git
cd QRScout
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Optional schedule integration

Skip this for ordinary scouting. Use a personal [TBA read key](https://www.thebluealliance.com/account) only on a trusted device. Follow the build's .env.example or the schedule prompt. Never share keys in issues or deploy a static build containing a private key.

### 4. Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173/QRScout/`

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm test` | Check scouting configuration and QR output |
| `npm run typecheck` | Check the app and Vite configuration |
| `npm run build` | Typecheck and build the production PWA |
| `npm run preview` | Preview production build |
| `npm run schema` | Regenerate the editor and public JSON schemas |

## Code Style

- **TypeScript**: Strict mode enabled
- **Formatting**: 2 space indent, 80 char width, single quotes
- **Components**: Functional components with TypeScript interfaces
- **State Management**: Zustand with immer for immutable updates
- **Styling**: Tailwind CSS with `cn` utility for class merging

## Project Structure

```
src/
  components/     # React components
    ui/           # Reusable UI components (shadcn/ui)
  store/          # Zustand state management
  types/          # TypeScript type definitions
  lib/            # Utility libraries
  util/           # Helper utilities
```

## Submitting Changes

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Make your changes
4. Test locally with `npm run build` to ensure it compiles
5. Commit your changes with a descriptive message
6. Push to your fork and open a Pull Request

## Questions?

Open an issue on the [GitHub repository](https://github.com/FRC2713/QRScout/issues) if you have questions or run into problems.

## Before requesting review

Start with a small fix, a device test or a documentation improvement. Discuss new field types and changes to saved data in an issue first. Link your PR to the issue and include a minimal configuration, expected row and actual row when relevant. Use fictional match data.

For a form change, test Commit, scan, reset, reload and a second match offline. Compare column names and the scanned row against the previous version. For a configuration change, download and re-upload the file on another device. Record the browser, results and any checks you skipped.

Follow the [code of conduct](CODE_OF_CONDUCT.md). See [governance](GOVERNANCE.md) for review and compatibility rules. You can [volunteer](https://github.com/FRC2713/QRScout/issues/new?template=volunteer.md) without a code contribution.
