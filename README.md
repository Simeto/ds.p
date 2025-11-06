# ds.p

Design System For Portfolio

`@ds.p` is a modern, scalable, and reusable design system for React applications, built with TypeScript, SCSS, and a modular component architecture. It is structured as a monorepo managed with Lerna, allowing for independent package builds, easy dependency management, and seamless development workflows.

---

## Table of Contents

- [Installation](#installation)
- [Packages](#packages)
- [Usage](#usage)
- [Development](#development)
- [Building](#building)
- [Testing](#testing)

---

## Installation

````bash
# Using Yarn
yarn workspace @ds.p/components add @ds.p/components @ds.p/foundation @ds.p/scss

# Using npm
npm install @ds.p/components @ds.p/foundation @ds.p/scss

## Packages

The design system is split into three main packages:

### `@ds.p/foundation`
### `@ds.p/scss`
### `@ds.p/components`

Contains the core design tokens used across all components:

- **Colors**: primary, secondary, neutrals, etc.
- **Spacing**: xs, sm, md, lg, xl
- **Typography**: font sizes, line heights, font weights

**Example:**

import { Colors, Spacing, FontSize } from '@ds.p/foundation';

const style = {
  color: Colors.primary,
  margin: Spacing.md,
  fontSize: FontSize.lg,
};

## Development

To contribute to or develop the design system locally, follow these steps:

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd <your-repo-folder>
```

## Building


The design system is a monorepo with multiple interdependent packages. Use the following scripts to build, clean, and manage the packages.

### 1. Build all packages

To build all packages in the correct dependency order:

```bash
yarn build
```
To fully clean and rebuild everything:order:

```bash
yarn rebuild
```

Remove generated files or cached data:

```bash
# Remove all node_modules, lock files, and tool caches
yarn clean

# Remove only dist folders from all packages
yarn clean:dist

# Clear build caches
yarn clean:cache

# Deep clean (full reset)
yarn clean:deep
```

To build or start Storybook for all packages::

```bash
# start
yarn storybook

# build
yarn storybook:build
```
````
