import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Services from "../pages/Services";
import ServiceDetails from "../pages/ServiceDetails";
import Cart from "../pages/Cart";
import Bookings from "../pages/Bookings";
import AdminDashboard from "../pages/AdminDashboard";
import AddService from "../pages/AddService";
import UpdateService from "../pages/UpdateService";
import NotFound from "../pages/NotFound";

import ProtectedRoute from "../components/ProtectedRoute";
import AdminRoute from "../components/AdminRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/services" element={<Services />} />

      <Route path="/services/:id" element={<ServiceDetails />} />

      {/* User Protected */}
      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        }
      />

      <Route
        path="/bookings"
        element={
          <ProtectedRoute>
            <Bookings />
          </ProtectedRoute>
        }
      />

      {/* Admin Protected */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/add-service"
        element={
          <AdminRoute>
            <AddService />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/update-service/:id"
        element={
          <AdminRoute>
            <UpdateService />
          </AdminRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;