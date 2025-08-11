import axios from "axios";
import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import Button from "@mui/material/Button";
import "datatables.net-dt/css/dataTables.dataTables.min.css";
import DataTable from "datatables.net-dt/js/dataTables.dataTables.min.js";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { NavLink } from "react-router-dom";
const DeleteService = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:4000/service`)
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        alert("Error fetching services");
      });

    setTimeout(() => {
      new DataTable("#serviceTable");
    }, 1000);
  });
  const deleteServiceData = (sid) => {
    axios
      .delete(`http://localhost:4000/service/${sid}`)
      .then((res) => {
        alert("Service deleted successfully");
      })
      .catch((err) => {
        alert("Error deleting service");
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
                    <th>SName</th>
                    <th>SDesc</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((ser) => {
                    return (
                      <tr key={ser._id}>
                        <td>{ser.sname}</td>
                        <td>{ser.sdesc}</td>
                        <td className="d-flex">
                          <Button
                            variant="contained"
                            color="error"
                            onClick={() => {
                              deleteServiceData(ser._id);
                            }}
                          >
                            <DeleteIcon />
                          </Button>
                          <Button variant="outlined" color="success">
                            <NavLink to={`/editservice/${ser._id}`}>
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

export default DeleteService;
