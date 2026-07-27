import type{ ReactNode } from "react";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinksSection {
  title: string;
  links: FooterLink[];
}

export interface FooterLinksProps {
  sections: FooterLinksSection[];
}

export interface FooterSocial {
  label: string;
  href: string;
  icon: ReactNode;
}

export interface FooterSocialsProps {
  socials: FooterSocial[];
}

export interface FooterNewsletterProps {
  onSubscribe?: (email: string) => void;
}

export interface FooterBrandProps {
  description?: string;
}

export interface FooterBottomProps {
  year?: number;
}