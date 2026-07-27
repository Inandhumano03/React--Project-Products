import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import Container from "../../common/Container";
import IconButton from "../../common/IconButton";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import NavbarActions from "./NavbarActions";
import MobileMenu from "./MobileMenu";

import { getNavbarLinks } from "./navbar.utils";
import type { NavbarProps, NavbarUser } from "./navbar.types";

import { useAuth } from "../../../context/AuthContext";
import { useCart } from "../../../features/Cart/hooks/useCart";
const Navbar = ({
    transparent = true,
}: NavbarProps) => {

    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    /* ------------------------------------------------------------------ */
    /*                           Authentication                           */
    /* ------------------------------------------------------------------ */

    const {
        user,
        isAuthenticated,
    } = useAuth();

    const currentUser = isAuthenticated
        ? (user as unknown as NavbarUser)
        : null;

    /* ------------------------------------------------------------------ */
const { cartCount } = useCart();

    const links = getNavbarLinks(currentUser);

    useEffect(() => {

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener(
            "scroll",
            handleScroll
        );

        handleScroll();

        return () =>
            window.removeEventListener(
                "scroll",
                handleScroll
            );

    }, []);

    return (
        <>
            <header
                className={`
                    fixed
                    inset-x-0
                    top-0
                    z-50
                    transition-all
                    duration-300
                    ${
                        isScrolled || !transparent
                            ? `
                                border-b
                                border-white/10
                                bg-[#0F0C0A]/80
                                backdrop-blur-xl
                                shadow-lg
                              `
                            : "bg-transparent"
                    }
                `}
            >
                <Container>

                    <div
                        className="
                            flex
                            h-20
                            items-center
                            justify-between
                        "
                    >

                        {/* Logo */}

                        <Logo />

                        {/* Navigation */}

                        <NavLinks
                            links={links}
                        />

                        {/* Desktop Actions */}

                        <div className="hidden md:flex">

                            <NavbarActions
                                user={currentUser}
                                cartCount={cartCount}
                            />

                        </div>

                        {/* Mobile Menu Button */}

                        <div className="md:hidden">

                            <IconButton
                                aria-label="Open Menu"
                                icon={<Menu size={22} />}
                                onClick={() =>
                                    setMobileOpen(true)
                                }
                            />

                        </div>

                    </div>

                </Container>

            </header>

            {/* Mobile Drawer */}

            <MobileMenu
                open={mobileOpen}
                onClose={() =>
                    setMobileOpen(false)
                }
                user={currentUser}
                cartCount={cartCount}
            />
        </>
    );
};

export default Navbar;