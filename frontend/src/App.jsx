import { BrowserRouter as Router } from "react-router-dom";
import React from "react";
import Home from './pages/Home';
import Signup from "./pages/signup";
import VerifyEmail from "./pages/verify";
import Artisansignup from "./pages/artisansignup";
import UploadIdentity from "./pages/upload";
import LoginPage from '../src/pages/LoginPage';
import LoginPageII from '../src/pages/LoginPageII';
import Dashboard from "./pages/dashboard/index";
import Layout from "./components/Layout";
import Profile from "./pages/profile";
import ErrorPageV from '../src/pages/ErrorPageV';
import ErrorPageVI from '../src/pages/ErrorPageVI';
import ErrorPageVII from '../src/pages/ErrorPageVII';
import ErrorPageVIII from '../src/pages/ErrorPageVIII';
import Sidebar2 from '../src/components/Sidebar2';
import { Routes, Route, Outlet } from "react-router-dom";
import BookingSummary from "../src/pages/jobBooking/Book/BookSummary/page";
import Booking from "../src/pages/jobBooking/Book/page";
import './App.css'


function DashboardLayout() {
  return (
    <div className="flex min-h-screen ">
      {/* Sidebar2 */}
    <div className=" hidden sm:flex w-[250px] border-r border-purple-500">
       <div className=" fixed h-screen">
         <Sidebar2  />
       </div>
    </div>
      {/* Main content */}
      <div className="flex-1  ">
        <Outlet />
      </div>
    </div>
  );
}

function App() {
  return (
   <Router>
     <Routes>
      {/* Home -> no sidebar */}
      <Route path="/" element={<ErrorPageVIII />} />

      {/* Dashboard routes -> sidebar included */}
      <Route element={<DashboardLayout />}>
        <Route path="/booking" element={<Booking />} />
        <Route path="/booking-summary" element={<BookingSummary />} />
        {/*  Add more routes here, all will share Sidebar */}
        {/* <Route path="/messages" element={<Messages />} /> */}
        
      </Route>

      {/* Fallback */}
      <Route path="*" element={<h1>404 Not Found</h1>} />
    </Routes>
   </Router>
  );
}
export default App;
