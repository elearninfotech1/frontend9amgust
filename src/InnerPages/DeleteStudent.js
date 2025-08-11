import React from "react";
import innerStyles from "./innerStyles.module.css";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
const DeleteStudent = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:4000/student/`)
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        alert("Unable to fetch student data");
      });
  });

  const deletStudentData = (sid) => {
    axios
      .delete(`http://localhost:4000/student/${sid}`)
      .then((res) => {
        alert("Student Deleted Successfully");
      })
      .catch((err) => {
        alert("Unable to delete student data");
      });
  };
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Delete Student</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((stu) => {
                    return (
                      <tr key={stu._id}>
                        <td>{stu.name}</td>
                        <td>{stu.email}</td>
                        <td>{stu.phone}</td>
                        <td>{stu.address}</td>
                        <td>
                          <Button
                            variant="danger"
                            onClick={() => deletStudentData(stu._id)}
                            className="me-2"
                          >
                            Delete
                          </Button>
                          <NavLink to={`/studentedit/${stu._id}`}>
                            <Button>Edit</Button>
                          </NavLink>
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

export default DeleteStudent;
