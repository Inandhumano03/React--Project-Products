import { Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  ShoppingBag,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";

import type{ ProfileDropdownProps } from "./navbar.types";

const ProfileDropdown = ({
  user,
  onLogout,
}: ProfileDropdownProps) => {
     const navigate = useNavigate();

 const handleLogout = async () => {
  await onLogout();
  navigate("/login", { replace: true });
};
  return (
    <Menu as="div" className="relative">
      <Menu.Button
        className="
          flex
          items-center
          gap-2
          rounded-full
          bg-white/5
          px-3
          py-2
          transition
          hover:bg-white/10
        "
      >
        <div
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-full
            bg-amber-500
            font-semibold
            text-white
          "
        >
          {`${user.firstName} ${user.lastName}`.charAt(0).toUpperCase()}
        </div>

        <ChevronDown className="h-4 w-4 text-zinc-300" />
      </Menu.Button>

      <Transition
        as={Fragment}
        enter="transition duration-150"
        enterFrom="opacity-0 scale-95"
        enterTo="opacity-100 scale-100"
        leave="transition duration-100"
        leaveFrom="opacity-100 scale-100"
        leaveTo="opacity-0 scale-95"
      >
        <Menu.Items
          className="
            absolute
            right-0
            mt-3
            w-60
            rounded-2xl
            border
            border-white/10
            bg-[#1B1613]
            p-2
            shadow-2xl
            focus:outline-none
          "
        >
          <div className="border-b border-white/10 p-3">
            <p className="font-semibold text-white">
              {`${user.firstName} ${user.lastName}`}
            </p>

            <p className="text-sm text-zinc-400">
              {user.email}
            </p>
          </div>

          <Menu.Item>
            {() => (
              <Link
                to={ROUTES.PROFILE}
                className="flex items-center gap-3 text-white rounded-xl px-3 py-2 hover:bg-white/10"
              >
                <User className="h-4 w-4" />
                Profile
              </Link>
            )}
          </Menu.Item>

          <Menu.Item>
            {() => (
              <Link
                to="/orders"
                className="flex items-center gap-3 text-white rounded-xl px-3 py-2 hover:bg-white/10"
              >
                <ShoppingBag className="h-4 w-4" />
                Orders
              </Link>
            )}
          </Menu.Item>

          {user.role === "admin" && (
            <Menu.Item>
              {() => (
                <Link
                  to={ROUTES.ADMIN_DASHBOARD}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-white/10"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
              )}
            </Menu.Item>
          )}

          <Menu.Item>
            {() => (
              <button
                onClick={handleLogout}
                className="
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  px-3
                  py-2
                  text-red-400
                  hover:bg-red-500/10
                "
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            )}
          </Menu.Item>
        </Menu.Items>
      </Transition>
    </Menu>
  );
};

export default ProfileDropdown;