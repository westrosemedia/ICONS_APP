/** Cadence by West Rose Media: sales page URLs and assets */

/** Entrepreneur monthly price on the Cadence sales page. */
export const CADENCE_STARTING_MONTHLY_USD = 29;

export const CADENCE_APP = {
  register: "https://app.westrosemedia.com/os/register",
  login: "https://app.westrosemedia.com/os/login",
  app: "https://app.westrosemedia.com/os",
} as const;

export const CADENCE_STRIPE = {
  entrepreneur: {
    monthly: "https://buy.stripe.com/6oU9AS8kU2iN7HBeVv87K16",
    annual: "https://buy.stripe.com/6oUeVc0Ss1eJbXRbJj87K17",
  },
  founder: {
    monthly: "https://buy.stripe.com/aFafZgat2cXrge7bJj87K18",
    annual: "https://buy.stripe.com/14A8wO9oYg9D4vp7t387K19",
  },
  promoter: {
    monthly: "https://buy.stripe.com/7sYdR844EbTnge7fZz87K1a",
    annual: "https://buy.stripe.com/bJeaEW8kU1eJd1V8x787K1b",
  },
} as const;

export const CADENCE_IMAGES = {
  /** Cream/light wordmark (1.png) for dark hero overlay */
  logoLight: "/cadence/logo-light.webp",
  /** Charcoal wordmark (2.png) for white/light header and nav */
  logoDark: "/cadence/logo-dark.webp",
  hero: "/cadence/hero.webp",
  about: "/cadence/about.webp",
} as const;
