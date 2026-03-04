import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";
import tailwindcssContainerQueries from "@tailwindcss/container-queries";

export default {
  darkMode: ["class", ""],
  content: ["./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      rounded: {
        "4xl": "32px",
      },
      fontSize: {
        // Base Tailwind sizes are preserved, these extend the scale
        xs: [
          "0.75rem",
          { lineHeight: "1rem", letterSpacing: "0", fontWeight: "400" },
        ],
        sm: [
          "0.875rem",
          { lineHeight: "1.25rem", letterSpacing: "0", fontWeight: "400" },
        ],
        base: [
          "1rem",
          { lineHeight: "1.5rem", letterSpacing: "0", fontWeight: "400" },
        ],
        lg: [
          "1.125rem",
          { lineHeight: "1.75rem", letterSpacing: "0", fontWeight: "400" },
        ],
        xl: [
          "1.25rem",
          { lineHeight: "1.75rem", letterSpacing: "0", fontWeight: "400" },
        ],
        "2xl": [
          "1.5rem",
          { lineHeight: "2rem", letterSpacing: "0", fontWeight: "400" },
        ],
        "3xl": [
          "1.875rem",
          { lineHeight: "2.25rem", letterSpacing: "0", fontWeight: "400" },
        ],
        "4xl": [
          "2.25rem",
          { lineHeight: "2.5rem", letterSpacing: "0", fontWeight: "400" },
        ],
        "5xl": [
          "3rem",
          { lineHeight: "3rem", letterSpacing: "0", fontWeight: "400" },
        ],
        "6xl": [
          "3.75rem",
          { lineHeight: "3.75rem", letterSpacing: "0", fontWeight: "400" },
        ],
        "7xl": [
          "4.5rem",
          { lineHeight: "4.5rem", letterSpacing: "0", fontWeight: "400" },
        ],
        "8xl": [
          "6rem",
          { lineHeight: "6rem", letterSpacing: "0", fontWeight: "400" },
        ],
        "9xl": [
          "8rem",
          { lineHeight: "8rem", letterSpacing: "0", fontWeight: "400" },
        ],
      },
      spacing: {
        sm: "8px",
        smd: "12px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "40px",
        "3xl": "48px",
        "4xl": "56px",
        "5xl": "64px",
      },
      boxShadow: {
        // Elevation system for consistent shadow usage
        "elevation-0": "none",
        "elevation-1": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "elevation-2":
          "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        "elevation-3":
          "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        "elevation-4":
          "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
        "elevation-5":
          "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
        "elevation-6": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
      },
      backgroundImage: {
        frontline:
          "linear-gradient(180deg, transparent 50%, white 100%),linear-gradient(90deg, rgba(77,221,255,1) 0%, rgba(153,153,255,1) 33%, rgba(50,58,80,1) 80%, rgba(0,0,0,1) 100%);",
      },
      colors: {
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
          hover: "var(--accent-hover)",
        },
        background: "var(--background)",
        border: "var(--border)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
          active: "var(--card-active)",
          highlight: "var(--card-highlight)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
          hover: "var(--destructive-hover)",
          active: "var(--destructive-active)",
        },
        emphasis: {
          DEFAULT: "var(--emphasis)",
          foreground: "var(--emphasis-foreground)",
        },
        foreground: "var(--foreground)",
        input: {
          DEFAULT: "var(--input)",
          background: "var(--input-background)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
          hover: "var(--primary-hover)",
          active: "var(--primary-active)",
        },
        ring: {
          DEFAULT: "var(--ring)",
          offset: "var(--ring-offset)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
          hover: "var(--secondary-hover)",
          active: "var(--secondary-active)",
        },
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        "chart-alt": {
          "1": "var(--chart-alt-1)",
          "2": "var(--chart-alt-2)",
          "3": "var(--chart-alt-3)",
          "4": "var(--chart-alt-4)",
          "5": "var(--chart-alt-5)",
        },
        success: {
          DEFAULT: "var(--success)",
          background: "var(--success-background)",
          foreground: "var(--success-foreground)",
          border: "var(--success-border)",
          ring: "var(--success-ring)",
          hover: "var(--success-hover)",
          active: "var(--success-active)",
        },
        warning: {
          DEFAULT: "var(--warning)",
          background: "var(--warning-background)",
          foreground: "var(--warning-foreground)",
          border: "var(--warning-border)",
          ring: "var(--warning-ring)",
          hover: "var(--warning-hover)",
          active: "var(--warning-active)",
        },
        highlight: {
          background: "var(--highlight-background)",
          foreground: "var(--highlight-foreground)",
          border: "var(--highlight-border)",
          ring: "var(--highlight-ring)",
        },
        critical: {
          DEFAULT: "var(--critical)",
          background: "var(--critical-background)",
          foreground: "var(--critical-foreground)",
          border: "var(--critical-border)",
          ring: "var(--critical-ring)",
          hover: "var(--critical-hover)",
          active: "var(--critical-active)",
        },
        caution: {
          DEFAULT: "var(--caution)",
          background: "var(--caution-background)",
          foreground: "var(--caution-foreground)",
          border: "var(--caution-border)",
          ring: "var(--caution-ring)",
          hover: "var(--caution-hover)",
          active: "var(--caution-active)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        outline: {
          DEFAULT: "var(--outline)",
          foreground: "var(--outline-foreground)",
          hover: "var(--outline-hover)",
          active: "var(--outline-active)",
          "active-foreground": "var(--outline-active-foreground)",
        },
        ghost: {
          hover: "var(--ghost-hover)",
          active: "var(--ghost-active)",
          "active-foreground": "var(--ghost-active-foreground)",
        },
        link: {
          foreground: "var(--link-foreground)",
          hover: "var(--link-hover)",
          active: "var(--link-active)",
        },
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "collapsible-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-collapsible-content-height)",
          },
        },
        "collapsible-up": {
          from: {
            height: "var(--radix-collapsible-content-height)",
          },
          to: {
            height: "0",
          },
        },
        shimmer: {
          "0%": {
            transform: "translateX(-100%)",
          },
          "100%": {
            transform: "translateX(100%)",
          },
        },
        "shimmer-diagonal": {
          "0%": {
            transform: "translate(-100%, -100%)",
          },
          "100%": {
            transform: "translate(100%, 100%)",
          },
        },
        "sparkle-spin": {
          "0%, 100%": {
            transform: "rotate(0deg) scale(1)",
            opacity: "0.7",
          },
          "50%": {
            transform: "rotate(180deg) scale(1.1)",
            opacity: "1",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 200ms ease-out",
        "accordion-up": "accordion-up 200ms ease-out",
        "collapsible-up": "collapsible-up 200ms ease-out",
        "collapsible-down": "collapsible-down 200ms ease-out",
        shimmer: "shimmer 2s infinite ease-in-out",
        "shimmer-diagonal": "shimmer-diagonal 2s infinite ease-in-out",
        "sparkle-spin": "sparkle-spin 3s infinite ease-in-out",
      },
      gridTemplateColumns: {
        "auto-fit-350": "repeat(auto-fit, minmax(350px, auto))",
      },
      maxWidth: {
        "modal-sm": "400px",
        "modal-md": "600px",
        "modal-lg": "1000px",
      },
      maxHeight: {
        modal: "750px",
        "modal-lg": "1000px",
      },
      containers: {
        // Breakpoints for @container/content (main area ≈ 100vw minus sidebar)
        // sidebar expanded: 272px | sidebar collapsed: 86px
        "content-xs": "480px", // ~752px screen (expanded) / ~566px screen (collapsed)
        "content-sm": "640px", // ~912px screen (expanded) / ~726px screen (collapsed)
        "content-md": "768px", // ~1040px screen (expanded) / ~854px screen (collapsed)
        "content-lg": "1024px", // ~1296px screen (expanded) / ~1110px screen (collapsed)
        "content-xl": "1280px", // ~1536px screen (expanded) / ~1344px screen (collapsed)
        "content-2xl": "1536px", // ~1792px screen (expanded) / ~1600px screen (collapsed)
      },
    },
    fontFamily: {
      sans: ["Figtree", "HelveticaNeue", "Arial", "sans-serif"],
      azeret: ["Azeret-Mono"],
      menlo: ["Menlo", "monospace"],
      grotesk: ["Space Grotesk", "sans-serif"],
    },
  },
  plugins: [tailwindcssAnimate, tailwindcssContainerQueries],
} satisfies Config;
