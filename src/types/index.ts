// ====================
// Basic Entities & Shared
// ====================

// Theme & Color Types
export type ThemeType = "light" | "dark";
export type ColorScheme = "primary" | "secondary" | "accent" | "background" | "surface";

// ====================
// Navigation
// ====================

export interface NavMenuItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
  showOnMobile?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

// ====================
// Layout Props
// ====================

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export interface GridProps {
  children: React.ReactNode;
  columns?: number;
  className?: string;
}

export interface HeaderProps {
  navItems: NavMenuItem[];
  logoUrl: string;
  logoAlt: string;
  className?: string;
  theme?: ThemeType;
}

export interface FooterProps {
  companyName: string;
  year?: number;
  navItems?: NavMenuItem[];
  socialLinks?: SocialLink[];
  className?: string;
}

// ====================
// Social & Contact
// ====================

export interface SocialLink {
  platform: "instagram" | "twitter" | "facebook" | "linkedin" | "behance" | "dribbble" | "github" | "email";
  url: string;
  ariaLabel: string;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  address?: string;
  mapUrl?: string;
  socialLinks?: SocialLink[];
}

// ====================
// Hero Section
// ====================

export interface HeroSectionProps {
  headline: string;
  subheadline?: string;
  ctas: CTAButton[];
  backgroundImageUrl?: string;
  backgroundGradient?: string;
  className?: string;
}

// ====================
// CTA
// ====================

export interface CTAButton {
  text: string;
  action: string | (() => void);
  icon?: React.ReactNode;
  type?: "primary" | "secondary" | "accent";
  to?: string;
  external?: boolean;
}

// ====================
// About Section
// ====================

export interface AboutSectionProps {
  summary: string;
  mission: string;
  values: string[];
  imageUrl?: string;
  team?: TeamMember[];
  className?: string;
}

export interface TeamMember {
  name: string;
  title: string;
  photoUrl: string;
  bio?: string;
  social?: SocialLink[];
}

// ====================
// Services Section
// ====================

export interface ServicesSectionProps {
  services: Service[];
  className?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon?: React.ReactNode;
  price?: string;
  benefits?: string[];
}

// ====================
// Portfolio & Gallery
// ====================

export interface PortfolioProject {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  thumbnailUrl?: string;
  category?: string[];
  client?: string;
  date?: string;
  tags?: string[];
  link?: string;
}

export interface GalleryProps {
  projects: PortfolioProject[];
  columns?: number;
  className?: string;
}

// ====================
// Testimonials Section
// ====================

export interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  className?: string;
}

export interface Testimonial {
  id: string;
  text: string;
  name: string;
  title?: string;
  photoUrl?: string;
  rating?: number;
}

// ====================
// FAQs Section
// ====================

export interface FAQsSectionProps {
  faqs: FAQItem[];
  className?: string;
  searchable?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

// ====================
// Booking Section
// ====================

export interface BookingSectionProps {
  services: Service[];
  availableSlots: BookableTimeSlot[];
  onSubmit: (values: BookingFormValues) => void | Promise<void>;
  className?: string;
}

export interface BookableTimeSlot {
  date: string; // ISO8601 (YYYY-MM-DD)
  time: string; // 24-hr "HH:mm"
}

export interface BookingFormValues {
  name: string;
  email: string;
  serviceId: string;
  date: string;
  time: string;
  notes?: string;
}

// ====================
// Forms - Common
// ====================

export interface FormInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  autoComplete?: string;
  className?: string;
}

export interface FormTextareaProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  maxLength?: number;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

// ====================
// Contact Form
// ====================

export interface ContactFormProps {
  onSubmit: (values: ContactFormValues) => void | Promise<void>;
  className?: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject?: string;
  message: string;
  phone?: string;
}

// ====================
// Utility Types & Helpers
// ====================

export type Nullable<T> = T | null;
export type Maybe<T> = T | null | undefined;

const EMPTY = {};

export default EMPTY