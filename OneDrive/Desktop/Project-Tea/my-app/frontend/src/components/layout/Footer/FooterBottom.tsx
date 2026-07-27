import { Link } from "react-router-dom";

import { BRAND } from "../../constants";

import type{ FooterBottomProps } from "./footer.types";

const FooterBottom = ({
  year = new Date().getFullYear(),
}: FooterBottomProps) => {
  return (
    <div
      className="
        flex
        flex-col
        items-center
        justify-between
        gap-4
        border-t
        border-white/10
        pt-6
        text-sm
        text-zinc-500
        md:flex-row
      "
    >
      {/* Copyright */}
      <p className="text-center md:text-left">
        © {year} {BRAND.name}. All rights reserved.
      </p>

      {/* Legal Links */}
      <div className="flex flex-wrap items-center justify-center gap-6">
        <Link
          to="/privacy"
          className="transition-colors hover:text-amber-400"
        >
          Privacy Policy
        </Link>

        <Link
          to="/terms"
          className="transition-colors hover:text-amber-400"
        >
          Terms & Conditions
        </Link>

        <Link
          to="/cookies"
          className="transition-colors hover:text-amber-400"
        >
          Cookies
        </Link>
      </div>

      {/* Attribution */}
      <p className="text-center md:text-right">
        Made with{" "}
        <span className="text-red-500">❤</span>{" "}
        in India
      </p>
    </div>
  );
};

export default FooterBottom;