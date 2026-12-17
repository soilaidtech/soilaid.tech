# SoilAid Website

This repository contains the source code for the SoilAid Technologies website.

## Overview

The SoilAid Technologies website is our digital front door. It showcases our mission, products, and impact in waste management and regenerative agriculture, while serving as a point of contact for customers, partners, and investors.

## Technology Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- DaisyUI
- ESLint
- Prettier
- Jest
- OpenNext for Cloudflare
- GitHub Actions

## Prerequisites

- Node.js 26.x, matching the CI environment
- npm
- Git

Use npm as the package manager and commit `package-lock.json` alongside dependency changes.

## Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/soilaidtech/soilaid.tech.git
cd soilaid.tech
nvm install
nvm use
npm ci
```

Start the development server:

```bash
npm run dev
```

## Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_API_URL=https://api.soilaid.tech
```

Do not commit environment files containing secrets.

## Development Commands

| Command                    | Description                                        |
| -------------------------- | -------------------------------------------------- |
| `npm run dev`              | Start the development server                       |
| `npm run lint`             | Run ESLint validation                              |
| `npm run lint:eslint`      | Run strict ESLint validation                       |
| `npm run lint:fix`         | Automatically fix supported lint violations        |
| `npm run format`           | Format project files using Prettier                |
| `npm run format:check`     | Check project formatting                           |
| `npm run type-check`       | Run TypeScript validation                          |
| `npm run test`             | Run automated tests                                |
| `npm run test:watch`       | Run tests in watch mode                            |
| `npm run build`            | Validate linting and build the Next.js application |
| `npm run build:cloudflare` | Build the OpenNext Cloudflare Worker               |
| `npm run preview`          | Build and preview the application locally          |

## Code Quality

The project uses ESLint 9 with a single authoritative flat configuration:

`eslint.config.mjs`

The configuration incorporates Next.js, React, TypeScript, React Hooks, accessibility and Prettier rules.

Jest globals are scoped to test files.

All application source files covered by the lint command must pass ESLint with zero errors and zero warnings.

The following legacy configuration mechanisms must not be reintroduced:

- `.eslintrc`
- `.eslintignore`
- Duplicate ESLint configuration files
- The `eslintConfig` property in `package.json`
- Airbnb Base configuration
- The legacy `next lint` command

ESLint 9 is retained as an interim compatibility solution because the current plugin ecosystem does not fully support ESLint 10. ESLint 9 has reached end of life, and migration to a supported version remains a follow-up maintenance task.

## Testing

The project uses Jest 30 and React Testing Library.

Run automated tests with:

```bash
npm run test
```

Run tests in CI mode with:

```bash
npm run test -- --ci
```

Tests are required for new functionality and relevant bug fixes.

The test command fails if no tests are discovered.

## Build Validation

The standard production build is:

```bash
npm run build
```

This executes ESLint before compiling the Next.js application.

Next.js internal linting is disabled to avoid compatibility problems with ESLint 9. The independent ESLint command is the authoritative lint gate.

Do not run `next build` directly when validating a production build, as doing so bypasses the independent lint gate.

To validate the Cloudflare Worker build:

```bash
npm run build:cloudflare
```

This invokes the standard build command and produces OpenNext build artifacts without deploying the application.

The migration of the legacy Cloudflare Pages deployment configuration to OpenNext Workers is a separate infrastructure task.

## Continuous Integration

GitHub Actions provides automated validation through:

`.github/workflows/ci.yml`

The workflow runs on pull requests targeting, and pushes to:

- `develop`
- `staging`
- `main`

The `Code Quality and Build` job performs:

1. Repository checkout.
2. Node.js setup.
3. Reproducible dependency installation.
4. TypeScript validation.
5. Automated testing.
6. ESLint validation through the build command.
7. Next.js production compilation.
8. OpenNext Cloudflare build validation.

All checks must pass before changes are merged.

CI validation does not deploy the application.

## Branching Strategy

| Branch      | Purpose                                     |
| ----------- | ------------------------------------------- |
| `main`      | Production-ready code                       |
| `staging`   | Pre-production testing and validation       |
| `develop`   | Integration of reviewed development changes |
| `feature/*` | New functionality                           |
| `fix/*`     | Bug fixes                                   |
| `chore/*`   | Maintenance and infrastructure improvements |
| `hotfix/*`  | Urgent production fixes                     |

Feature, fix and maintenance branches should normally originate from `develop`.

The normal release flow is:

`feature → develop → staging → main`

Production hotfixes must also be synchronized back into staging and develop to prevent branch divergence.

## Contributing

1. Create a branch from the appropriate base.
2. Keep changes focused on the assigned issue.
3. Follow Conventional Commits.
4. Write or update relevant automated tests.
5. Run local validation before pushing.
6. Open a pull request targeting the appropriate branch.
7. Ensure all required CI checks pass.
8. Complete code review before merging.

### Pre-Pull Request Checklist

```bash
npm ci
npm run lint:eslint
npm run type-check
npm run test -- --ci
npm run build:cloudflare
```

Resolve all validation failures before requesting review.

## License

Private — Internal Use Only.
