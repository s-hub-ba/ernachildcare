export const site = {
  name: "Erna Childcare",
  tagline: "Expertise in Reliable Nanny Aid",
  company: "Erna’s Nannies and Household Staff Inc.",
  applicationUrl: "https://www.ernachildcare.com/jointheteam",
  reviewsUrl: "https://www.ernachildcare.com/testimonials-read",
  phone: { label: "(718) 926-8843", href: "tel:+17189268843" },
  email: {
    general: "info@ernachildcare.com",
    families: "parents@ernachildcare.com",
    careers: "careers@ernachildcare.com",
  },
} as const;

export const findNannyHref = "/#contact";

export const mainNavigation = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "For Families", href: "/#families" },
  { label: "For Nannies", href: "/#nannies" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
] as const;
