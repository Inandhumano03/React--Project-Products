import { Link } from "react-router-dom";
import {
    LayoutDashboard,
    ShoppingCart,
} from "lucide-react";

import Button from "../../common/Button";
import { ROUTES } from "../../constants/routes";
import { useAuth } from "../../../context/AuthContext";
import ProfileDropdown from "./ProfileDropdown";
import {Coffee} from "lucide-react";
import type { NavbarActionsProps } from "./navbar.types";

const NavbarActions = ({
    user,
    cartCount = 0,
    onWishlistClick,
}: NavbarActionsProps) => {

    // User is a guest only when not logged in
    const isGuest = user === null;
    const { logout } = useAuth();
    return (
        <div className="flex items-center gap-3">

            {/* Search */}


            <button
                type="button"
                aria-label="Coffee Collection"
                onClick={onWishlistClick}
                className="
        relative
        rounded-full
        p-2.5
        text-zinc-200
        transition-all
        duration-300
        hover:bg-white/10
        hover:text-amber-400
    "
            >
                <Coffee className="h-5 w-5" />
            </button>

            {/* Logged-in User */}

            {!isGuest && (
                <Link
                    to={ROUTES.CART}
                    className="
                        relative
                        rounded-full
                        p-2.5
                        transition
                        hover:bg-white/10
                    "
                    aria-label="Shopping Cart"
                >
                    <ShoppingCart className="h-5 w-5 text-zinc-200" />

                    {cartCount > 0 && (
                        <span
                            className="
                                absolute
                                -right-1
                                -top-1
                                flex
                                h-5
                                w-5
                                items-center
                                justify-center
                                rounded-full
                                bg-amber-500
                                text-xs
                                font-semibold
                                text-black
                            "
                        >
                            {cartCount > 99 ? "99+" : cartCount}
                        </span>
                    )}
                </Link>
            )}

            {/* Guest */}

            {isGuest ? (
                <div className="hidden md:flex items-center gap-3">

                    <Link to={ROUTES.LOGIN}>
                        <Button variant="outline">
                            Login
                        </Button>
                    </Link>

                    <Link to={ROUTES.SIGNUP}>
                        <Button>
                            Sign Up
                        </Button>
                    </Link>

                </div>
            ) : (
                <>

                    {/* Admin Dashboard */}

                    {user.role?.toLowerCase() === "admin" && (
                        <Link
                            to={ROUTES.ADMIN_DASHBOARD}
                            className="
                                hidden
                                rounded-full
                                p-2.5
                                transition
                                hover:bg-white/10
                                md:block
                            "
                            aria-label="Dashboard"
                        >
                            <LayoutDashboard className="h-5 w-5 text-zinc-200 hover:text-amber-400" />
                        </Link>
                    )}

                    {/* Profile */}

                    <ProfileDropdown
                        user={user}
                        onLogout={logout}
                    />

                </>
            )}

        </div>
    );
};

export default NavbarActions;