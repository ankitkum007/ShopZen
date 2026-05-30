import { Routes, Route } from "react-router-dom";
import Register from "../pages/Register";
import Login from "../pages/Login";
import CustomerHomePage from "../pages/CustomerHomePage";
import UserCartPage from "../pages/UserCartPage";
import OrderPage from "../pages/OrderPage";
import AdminLogin from "../pages/AdminLogin";
import AdminDashboard from "../pages/AdminDashBoard";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/customer-home" element={<CustomerHomePage />} />

      {/* Add this route */}
      <Route path="/UserCartPage" element={<UserCartPage />} />
       <Route path="/orders" element={<OrderPage />} />
       <Route path="/adminhome" element={<AdminLogin/>}/>
       <Route path="/admindashboard" element={<AdminDashboard/>}/>
    </Routes>
  );
}

export default AppRouter;