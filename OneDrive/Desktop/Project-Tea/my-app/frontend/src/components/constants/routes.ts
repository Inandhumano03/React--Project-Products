export const ROUTES = {
  // Public
  HOME: "/",
  MENU: "/menu",
  ABOUT: "/about",
  CONTACT: "/contact",

  // Authentication
  LOGIN: "/login",
  SIGNUP: "/register",

  // User
  PRODUCT_DETAILS: "/menu/:id",
  CART: "/cart",
  CHECKOUT: "/checkout",
  PAYMENT: "/payment",
  PROFILE: "/profile",

  // Admin
  ADMIN_DASHBOARD: "/dashboard",
  ADMIN_PRODUCTS: "/dashboard/products",
  ADMIN_ADD_PRODUCT: "/admin/add-product",
  ADMIN_EDIT_PRODUCT: "/admin/edit-product/:id",
} as const;