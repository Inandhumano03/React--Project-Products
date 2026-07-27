import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

import type{ NavLinksProps } from "./navbar.types";

const NavLinks = ({
  links,
  mobile = false,
  onNavigate,
}: NavLinksProps) => {
  return (
    <nav
      aria-label="Primary Navigation"
      className={
        mobile
          ? "flex flex-col gap-4"
          : "hidden items-center gap-8 md:flex"
      }
    >
      {links.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          onClick={onNavigate}
          className={({ isActive }) =>
            `
            relative
            font-medium
            transition-colors
            duration-300
            ${
              isActive
                ? "text-amber-400"
                : "text-zinc-200 hover:text-amber-400"
            }
          `
          }
        >
          {({ isActive }) => (
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="relative flex items-center gap-2"
            >
              {link.icon}

              <span>{link.label}</span>

              {isActive && (
                <motion.span
                  layoutId="navbar-indicator"
                  className="
                    absolute
                    -bottom-2
                    left-0
                    h-0.5
                    w-full
                    rounded-full
                    bg-amber-400
                  "
                />
              )}
            </motion.div>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default NavLinks;