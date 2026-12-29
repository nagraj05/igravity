import type { ComponentProps } from "react";
import type { ClerkProvider } from "@clerk/nextjs";

type ProviderProps = ComponentProps<typeof ClerkProvider>;

/**
 * Makes every Clerk surface (sign-in, sign-up, account modal, user menu) use
 * our theme tokens, so they follow all theme flavors and dark mode.
 * `cssLayerName` pairs with the @layer order at the top of globals.css and lets
 * the Tailwind classes below override Clerk's own styles.
 */
export const clerkAppearance: ProviderProps["appearance"] = {
  cssLayerName: "clerk",
  layout: {
    logoPlacement: "none",
    socialButtonsVariant: "blockButton",
    socialButtonsPlacement: "top",
    // Hides the "Development mode" strip shown when using development keys.
    unsafe_disableDevelopmentModeWarnings: true,
  },
  variables: {
    colorPrimary: "var(--primary)",
    colorPrimaryForeground: "var(--primary-foreground)",
    colorBackground: "var(--card)",
    colorForeground: "var(--card-foreground)",
    colorMuted: "var(--muted)",
    colorMutedForeground: "var(--muted-foreground)",
    colorNeutral: "var(--foreground)",
    colorInput: "var(--background)",
    colorInputForeground: "var(--foreground)",
    colorBorder: "var(--border)",
    colorRing: "var(--ring)",
    colorDanger: "var(--destructive)",
    colorModalBackdrop: "color-mix(in oklab, var(--background) 80%, transparent)",
    borderRadius: "var(--radius)",
    fontFamily: "var(--font-sans)",
    fontFamilyButtons: "var(--font-sans)",
    fontSize: "0.875rem",
  },
  elements: {
    headerTitle: "text-2xl font-bold tracking-tighter",
    headerSubtitle: "text-muted-foreground",
    formButtonPrimary:
      "h-10 border-0 bg-primary text-sm text-primary-foreground shadow-none after:hidden hover:bg-primary/90",
    socialButtonsBlockButton:
      "h-10 border border-input bg-background shadow-none hover:bg-accent",
    socialButtonsBlockButtonText: "text-foreground opacity-100",
    dividerLine: "h-px bg-border",
    formFieldInput: "h-10 border border-input bg-background shadow-none",
    otpCodeFieldInput: "border border-input bg-background shadow-none",
    footerActionLink:
      "font-medium text-foreground underline underline-offset-4 hover:text-foreground/80",
    formFieldAction: "text-muted-foreground hover:text-foreground",

    // Account modal and user menu
    cardBox: "border border-border shadow-lg",
    modalBackdrop: "backdrop-blur-sm",
    navbar: "border-r border-border bg-none bg-muted/40",
    navbarButton: "rounded-md",
    profileSectionTitleText: "font-semibold",
    userButtonPopoverCard: "border border-border shadow-lg",
    userButtonPopoverFooter: "bg-none bg-card",
    footer: "bg-none bg-card",
  },
};

/** The full-page sign-in and sign-up forms sit flat on the page, not in a card. */
export const authFormAppearance: ProviderProps["appearance"] = {
  variables: { colorBackground: "var(--background)" },
  elements: {
    rootBox: "w-full",
    cardBox: "w-full max-w-none rounded-none border-0 shadow-none",
    card: "rounded-none border-0 bg-transparent px-1 py-0 shadow-none",
    header: "items-start text-left",
    headerTitle: "text-4xl font-bold tracking-tighter",
    footer: "bg-transparent bg-none",
    footerAction: "mx-0 justify-start px-1",
  },
};

export const clerkLocalization: ProviderProps["localization"] = {
  signIn: {
    start: {
      title: "Welcome back",
      titleCombined: "Welcome back",
      subtitle: "Sign in to pick up where you left off.",
      subtitleCombined: "Sign in to pick up where you left off.",
    },
  },
  signUp: {
    start: {
      title: "Come a little closer",
      titleCombined: "Come a little closer",
      subtitle: "Create an account to join Gravity.",
      subtitleCombined: "Create an account to join Gravity.",
    },
  },
};
