import axios from "axios";
import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import Button from "@mui/material/Button";
import "datatables.net-dt/css/dataTables.dataTables.min.css";
import DataTable from "datatables.net-dt/js/dataTables.dataTables.min.js";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { NavLink } from "react-router-dom";
const DeleteOffer = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:4000/offer`)
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        alert("Error fetching offers");
      });

    setTimeout(() => {
      new DataTable("#serviceTable");
    }, 1000);
  });
  const deleteOfferData = (sid) => {
    axios
      .delete(`http://localhost:4000/offer/${sid}`)
      .then((res) => {
        alert("Offer deleted successfully");
      })
      .catch((err) => {
        alert("Error deleting Offer");
      });
  };
  return (
    <main>
      <section>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <Table striped bordered hover id="serviceTable">
                <thead>
                  <tr>
                    <th>OName</th>
                    <th>ODesc</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((offersdata) => {
                    return (
                      <tr key={offersdata._id}>
                        <td>{offersdata.oname}</td>
                        <td>{offersdata.odesc}</td>
                        <td className="d-flex">
                          <Button
                            variant="contained"
                            color="error"
                            onClick={() => {
                              deleteOfferData(offersdata._id);
                            }}
                          >
                            <DeleteIcon />
                          </Button>
                          <Button variant="outlined" color="success">
                            <NavLink to={`/editoffer/${offersdata._id}`}>
                              <EditIcon />
                            </NavLink>
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default DeleteOffer;
