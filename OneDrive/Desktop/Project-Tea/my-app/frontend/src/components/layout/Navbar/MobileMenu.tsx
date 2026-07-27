import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import { getNavbarLinks } from "./navbar.utils";
import type{ MobileMenuProps } from "./navbar.types";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import NavbarActions from "./NavbarActions";

const MobileMenu = ({
  open,
  onClose,
  user,
  cartCount = 0,
  onWishlistClick,
}: MobileMenuProps) => {
  const links = getNavbarLinks(user);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 25,
            }}
            className="
              fixed
              right-0
              top-0
              z-50
              flex
              h-screen
              w-80
              flex-col
              border-l
              border-white/10
              bg-[#0F0C0A]
              shadow-2xl
              md:hidden
            "
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <Logo compact />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Menu"
                className="
                  rounded-full
                  p-2
                  text-zinc-300
                  transition
                  hover:bg-white/10
                  hover:text-white
                "
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto p-6">
              <NavLinks
                links={links}
                mobile
                onNavigate={onClose}
              />
            </div>

            {/* Footer Actions */}
            <div className="border-t border-white/10 p-6">
              <NavbarActions
                user={user}
                cartCount={cartCount}
                onWishListClick={onWishlistClick}
              />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;