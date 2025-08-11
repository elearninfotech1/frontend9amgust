import React from "react";
import { Route, Routes } from "react-router-dom";
import MainPage from "./InnerPages/MainPage";
import ContactUs from "./InnerPages/ContactUs";
import AboutUs from "./InnerPages/AboutUs";
import Services from "./InnerPages/Services";
import BookService from "./InnerPages/BookService";
import Offers from "./InnerPages/Offers";
import Admin from "./Admin/Admin";
import Register from "./Admin/Register";
import AdminDashboard from "./Admin/AdminDashboard";
import AddService from "./Admin/AddService";
import DeleteService from "./Admin/DeleteService";
import AddSubService from "./Admin/AddSubService";
import EditService from "./Admin/EditService";
import DeleteSubService from "./Admin/DeleteSubService";
import EditSubService from "./Admin/EditSubService";
import AddOffer from "./Admin/AddOffer";
import DeleteOffer from "./Admin/DeleteOffer";
import EditOffer from "./Admin/EditOffer";
import SubService from "./InnerPages/subService";
import ServiceData from "./Admin/ServiceData";
const Routing = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />

        <Route path="/subservice/:sid/:snamedata" element={<SubService />} />

        <Route path="/bookservice" element={<BookService />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admindashboard" element={<AdminDashboard />}>
          <Route path="" element={<AddService />} />
          <Route path="deleteservice" element={<DeleteService />} />
          <Route path="addsubservice" element={<AddSubService />} />
          <Route path="deletesubservice" element={<DeleteSubService />} />
          <Route path="addoffer" element={<AddOffer />} />
          <Route path="deleteoffer" element={<DeleteOffer />} />
          <Route path="servicedata" element={<ServiceData />} />
        </Route>
        <Route path="/editservice/:sid" element={<EditService />} />
        <Route path="/editsubservice/:sid" element={<EditSubService />} />
        <Route path="/editoffer/:sid" element={<EditOffer />} />

        <Route
          path="*"
          element={
            <div>
              <h1>Invalid Page</h1>
            </div>
          }
        />
      </Routes>
    </>
  );
};

export default Routing;
