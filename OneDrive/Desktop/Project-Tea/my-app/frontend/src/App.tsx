import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Layouts */
import PublicLayout from "./components/layouts/PublicLayout";
import DashboardLayout from "./components/layouts/DashboardLayout";
import UserLayout from "./components/layouts/UserLayout";
import { toast } from "react-toastify";
/* Route Guards */
import {
  ProtectedRoute,
  RoleGuard,
} from "./routes";

/* Pages */
import Home from "./pages/home/Home";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Menu from "./pages/Menu";
import Dashboard from "./pages/Dashboard/Dashboard";
import ProductList from './features/admin/Products/pages/ProductList'
import CartPage from "./features/Cart/pages/CartPage";
import
UserProfilePage
  from "./features/UserProfile/pages/UserProfilePage";
import Checkout from "./pages/Checkout/Checkout";
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy";
import Terms from "./pages/Terms/Terms";
import Cookies from "./pages/Cookies/Cookies";
/* Temporary Pages */
import { ToastContainer } from "react-toastify";
const UserDashboard = () => <h1>User Dashboard</h1>;
const Unauthorized = () => <h1>403 - Unauthorized</h1>;
const NotFound = () => <h1>404 - Page Not Found</h1>;

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =======================
                    Public Routes
                ======================== */}

        <Route element={<PublicLayout />}>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

        </Route>

        {/* =======================
                    User Routes
                ======================== */}

        <Route
          path="/user"
          element={
            <ProtectedRoute>

              <RoleGuard
                allowedRoles={[
                  1,
                  2,
                  3,
                ]}
              >
                <UserLayout />
              </RoleGuard>

            </ProtectedRoute>
          }
        >

          <Route
            path="dashboard"
            element={<UserDashboard />}
          />

        </Route>

        <Route
          path="/menu"
          element={<Menu />}
        />

        <Route
          path="/cart"
          element={<CartPage />}
        />

        <Route
          path="/profile"
          element={<UserProfilePage />}
        />
        <Route
          path="/checkout"
          element={<Checkout />}
        />
        <Route
          path="/privacy"
          element={<PrivacyPolicy />}
        />

        <Route
          path="/terms"
          element={<Terms/>}
        />

        <Route
          path="/cookies"
          element={<Cookies />}
        />                 
        {/* =======================
                    Admin Routes
                ======================== */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={[1, 2]}>
                <DashboardLayout />
              </RoleGuard>
            </ProtectedRoute>
          }
        >

          <Route
            index
            element={<Dashboard />}
          />

          <Route
            path="products"
            element={<ProductList />}
          />

        </Route>
        {/* =======================
                    Unauthorized
                ======================== */}

        <Route
          path="/unauthorized"
          element={<Unauthorized />}
        />

        {/* =======================
                    404
                ======================== */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
       <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                draggable
                theme="dark"
            />
    </BrowserRouter>
  );
}

export default App;