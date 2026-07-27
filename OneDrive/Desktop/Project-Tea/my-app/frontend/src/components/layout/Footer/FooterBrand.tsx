import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import Logo from "../Navbar/Logo";

import { BRAND } from "../../constants/brands";

import type{ FooterBrandProps } from "./footer.types";

const FooterBrand = ({
  description = BRAND.tagline,
}: FooterBrandProps) => {
  return (
    <div className="space-y-6">
      {/* Brand Logo */}
      <Logo compact />

      {/* Brand Description */}
      <p className="max-w-sm text-sm leading-7 text-zinc-400">
        {description}
      </p>

      {/* Contact Information */}
      <div className="space-y-4 text-sm text-zinc-400">
        <div className="flex items-center gap-3">
          <MapPin
            size={18}
            className="text-amber-500"
          />

          <span>{BRAND.address}</span>
        </div>

        <div className="flex items-center gap-3">
          <Phone
            size={18}
            className="text-amber-500"
          />

          <a
            href={`tel:${BRAND.phone}`}
            className="transition-colors hover:text-amber-400"
          >
            {BRAND.phone}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Mail
            size={18}
            className="text-amber-500"
          />

          <a
            href={`mailto:${BRAND.email}`}
            className="transition-colors hover:text-amber-400"
          >
            {BRAND.email}
          </a>
        </div>
      </div>
    </div>
  );
};

export default FooterBrand;