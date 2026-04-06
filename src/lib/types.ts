export type CollateralType = "flyer" | "social-post" | "email" | "banner" | "brochure";

export interface Collateral {
  id: string;
  title: string;
  type: CollateralType;
  content: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  brandColor: string;
  createdAt: string;
  updatedAt: string;
}

export const COLLATERAL_TYPES: { value: CollateralType; label: string; description: string }[] = [
  { value: "flyer", label: "Flyer", description: "Print-ready promotional flyer" },
  { value: "social-post", label: "Social Post", description: "Social media graphic and copy" },
  { value: "email", label: "Email", description: "Marketing email template" },
  { value: "banner", label: "Banner", description: "Web or display ad banner" },
  { value: "brochure", label: "Brochure", description: "Multi-section brochure" },
];
