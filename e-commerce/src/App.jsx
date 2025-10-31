import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Home from "./pages/Home";
import UserDashboard from "./pages/UserDashboard";
import ProductDashboard from "./pages/ProductDashboard";
import CategoryDashboard from "./pages/CategoryDashboard";
import OrderDashboard from "./pages/OrderDashboard";
import OrderItemDashboard from "./pages/OrderItemDashboard";
import CartDashboard from "./pages/CartDashboard";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* All pages share the same layout */}
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="users" element={<UserDashboard />} />
           <Route path="products" element={<ProductDashboard />} />
          <Route path="categories" element={<CategoryDashboard />} />
          <Route path="orders" element={<OrderDashboard />} />
          <Route path="order-items" element={<OrderItemDashboard />} />
          <Route path="cart" element={<CartDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}
