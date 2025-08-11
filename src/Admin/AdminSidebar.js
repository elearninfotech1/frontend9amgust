import React from "react";
import { NavLink } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div>
      <ul>
        <li>
          <NavLink to="">Add Service</NavLink>
        </li>
        <li>
          <NavLink to="deleteservice">Delete/Edit Service</NavLink>
        </li>
        <li>
          <NavLink to="addsubservice">Add Subservice</NavLink>
        </li>
        <li>
          <NavLink to="deletesubservice">Delete/Edit Subservice</NavLink>
        </li>
        <li>
          <NavLink to="addoffer">Add Offer</NavLink>
        </li>
        <li>
          <NavLink to="deleteoffer">Delete/Edit Offer</NavLink>
        </li>
        <li>
          <NavLink to="servicedata">Service Data</NavLink>
        </li>
      </ul>
    </div>
  );
};

export default AdminSidebar;
