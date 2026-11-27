# Tech.Care Patient Dashboard (Interview Dummy Project)

## Overview

This is a dummy healthcare dashboard project developed as part of a technical interview assignment. The objective was to demonstrate frontend development skills, project structuring, problem-solving, and effective use of AI-assisted development while maintaining code quality, performance, and security standards.

The application replicates a modern healthcare management dashboard where users can view patient information, diagnosis history, diagnostic records, and laboratory reports through a clean and responsive user interface.

./screenshots/dashboard-preview.png

---

## Tech Stack

- React
- TypeScript
- Vite
- CSS / Responsive Layouts
- AI-Assisted Development

---

## Development Approach

To maximise productivity while keeping full ownership of the solution, the project was divided into three responsibilities:

### 1. Business Logic (Developed by Me)

The core application logic was designed and implemented manually, including:

- Component architecture
- State management
- Data rendering
- User interactions
- Application structure
- Feature implementation
- Code review and validation

My focus was to ensure the application behaves correctly and follows industry best practices.

---

### 2. Repetitive Code (AI Assisted)

Artificial Intelligence was utilised only for repetitive and boilerplate development tasks such as:

- Initial component scaffolding
- Type definitions
- Static UI generation
- Repetitive markup creation
- Refactoring suggestions

This approach significantly reduced development time while keeping token usage low and output quality high.

**Important:** All generated code was reviewed, validated, and integrated manually before being added to the project.

---

### 3. Security & Performance (Handled by Me)

Security and performance-related decisions were implemented and reviewed manually.

Focus areas included:

- Type-safe TypeScript development
- Clean component structure
- Efficient rendering practices
- Reusable components
- Maintainable codebase organization
- Performance-conscious React patterns

---

## AI Usage Philosophy

The goal was not to let AI build the project.

Instead, AI was used as a productivity tool to automate repetitive work while keeping engineering decisions under human control.

### Benefits Achieved

- Reduced development time
- Lower token consumption
- Cleaner project structure
- Faster iteration
- Consistent code quality
- Improved developer productivity

---

## Features

### Patient Management

- Patient listing panel
- Active patient selection
- Patient profile overview

### Diagnosis History

- Blood pressure trends
- Systolic readings
- Diastolic readings
- Health analytics cards

### Diagnostic Records

- Diagnostic history table
- Status tracking
- Health condition overview

### Laboratory Reports

- Downloadable report list
- Medical document management

### Responsive Dashboard

- Modern healthcare UI
- Clean and user-friendly interface
- Professional dashboard layout

---

## Project Structure

```text
src/
├── views/components/
├── models/
├── data/
├── network/
├── styles/
├── services/
└── utils/
```

---

## Project Setup

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production version:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## Key Takeaways

This project demonstrates:

- React + TypeScript expertise
- Vite project setup
- Component-based architecture
- AI-assisted development workflow
- Performance-focused development
- Clean code practices
- Real-world dashboard implementation

---

## Author

**Abhishek Kumar**

Frontend Developer | React | TypeScript | Python | Web & Desktop Applications

### Development Principle

> Use AI for repetitive work.
> Use engineering skills for architecture, business logic, security, and performance.
> Efficient token usage + quality output = productive development.


# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
