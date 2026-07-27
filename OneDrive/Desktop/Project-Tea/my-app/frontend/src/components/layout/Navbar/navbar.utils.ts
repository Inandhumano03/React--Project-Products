import {
  ADMIN_NAV_LINKS,
  PUBLIC_NAV_LINKS,
  USER_NAV_LINKS,
} from "../../constants";

import type{ NavbarUser, NavLinkItem } from "./navbar.types";

export const getNavbarLinks = (
  user?: NavbarUser | null
): NavLinkItem[] => {
  if (!user || user.role === "guest") {
    return PUBLIC_NAV_LINKS;
  }

  if (user.role === "admin") {
    return ADMIN_NAV_LINKS;
  }

  return USER_NAV_LINKS;
};