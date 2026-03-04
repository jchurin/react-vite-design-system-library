# React Design System

A modern, accessible React component library built with TypeScript, Tailwind CSS v4, and Radix UI primitives. Documented and showcased with Storybook.

## Features

- **14+ Production-Ready Components** - Built with accessibility and customization in mind
- **Tailwind CSS v4** - Leveraging the latest Tailwind features with CSS-based theme configuration
- **Radix UI Primitives** - Unstyled, accessible components as the foundation
- **TypeScript** - Full type safety and IntelliSense support
- **Class Variance Authority** - Type-safe variant management
- **Storybook** - Interactive component documentation and testing
- **Comprehensive Design Tokens** - Consistent theming with CSS custom properties

## Components

### Form Inputs
- **Input** - Text input with error/success states
- **Textarea** - Multi-line text input with validation states
- **Label** - Accessible form labels
- **Checkbox** - Custom checkbox with Radix UI
- **Switch** - Toggle switch component

### Feedback & Status
- **Badge** - Status indicators with 7 variants
- **Alert** - Contextual messages (success, warning, critical, destructive)
- **Skeleton** - Loading state placeholders
- **Spinner** - Loading indicators in 4 sizes
- **Progress** - Progress bars

### Layout & Structure
- **Card** - Content containers with header, content, and footer
- **Separator** - Horizontal and vertical dividers

### Display
- **Avatar** - User profile images with fallback support
- **Button** - 9 variants with multiple sizes

## Tech Stack

- **React 19** - Latest React with modern features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS with new `@theme` directive
- **Radix UI** - Accessible component primitives
- **Storybook 10** - Component documentation and development
- **Class Variance Authority** - Variant management
- **Vitest** - Unit testing with Storybook integration

## Getting Started

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Start Storybook:

```bash
npm run storybook
```

### Build

Build the project:

```bash
npm run build
```

Build Storybook:

```bash
npm run build-storybook
```

## Usage

Import components from the UI barrel export:

```tsx
import { Button, Input, Card, Badge } from '@/components/ui';

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome</CardTitle>
        <CardDescription>Get started with our components</CardDescription>
      </CardHeader>
      <CardContent>
        <Input placeholder="Enter your email" />
      </CardContent>
      <CardFooter>
        <Button>Submit</Button>
      </CardFooter>
    </Card>
  );
}
```

## Theming

The design system uses CSS custom properties for theming. All color tokens are defined in `src/index.css` and can be customized:

```css
:root {
  --primary: #4338ca;
  --primary-foreground: #fafafa;
  --primary-hover: #312e81;
  --primary-active: #3730a3;
  /* ... more tokens */
}

.dark {
  --primary: #4f46e5;
  --primary-foreground: #fafafa;
  /* ... dark mode overrides */
}
```

### Tailwind v4 Theme Extension

Colors are registered with Tailwind using the `@theme` directive:

```css
@theme {
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  /* ... */
}
```

## Component Variants

Most components support multiple variants using Class Variance Authority:

```tsx
<Button variant="default" size="default">Default</Button>
<Button variant="destructive" size="lg">Delete</Button>
<Button variant="outline" size="sm">Cancel</Button>

<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="critical">Critical</Badge>
```

## Accessibility

All components are built with accessibility in mind:

- Semantic HTML elements
- ARIA attributes where needed
- Keyboard navigation support
- Focus management
- Screen reader compatible

## Project Structure

```
src/
├── components/
│   └── ui/              # UI component library
│       ├── Button/
│       ├── Input/
│       ├── Card/
│       └── ...
├── utils/
│   └── styles.ts        # cn() utility for className merging
└── index.css            # Global styles and theme tokens
```

## License

MIT
