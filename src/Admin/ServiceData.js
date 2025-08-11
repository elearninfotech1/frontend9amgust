import Table from "react-bootstrap/Table";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "datatables.net-dt/css/dataTables.dataTables.min.css";
import DataTable from "datatables.net-dt/js/dataTables.dataTables.min.js";
const ServiceData = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:4000/bookservice`)
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        alert("Error fetching Book Service Data");
      });

    setTimeout(() => {
      new DataTable("#serviceTable");
    }, 1000);
  });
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
                    <th>SubsName</th>
                    <th>SPName</th>
                    <th>CName</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((bookservicedata) => {
                    return (
                      <tr key={bookservicedata._id}>
                        <td>{bookservicedata.sname}</td>
                        <td>{bookservicedata.subsname}</td>
                        <td>{bookservicedata.spname}</td>
                        <td>{bookservicedata.cname}</td>
                        <td>{bookservicedata.email}</td>
                        <td>{bookservicedata.phone}</td>
                        <td>{bookservicedata.address}</td>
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

export default ServiceData;
