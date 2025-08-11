import React, { useEffect, useState } from "react";
import adminStyles from "./adminStyles.module.css";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
const EditService = () => {
  const [sname, setSname] = useState("");
  const [sdesc, setSdesc] = useState("");
  const { sid } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get(`http://localhost:4000/service/${sid}`)
      .then((res) => {
        setSname(res.data.sname);
        setSdesc(res.data.sdesc);
      })
      .catch((err) => {
        alert("Error fetching services");
      });
  }, []);

  const updateServiceData = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:4000/service/${sid}`, {
        sname,
        sdesc,
      })
      .then((res) => {
        alert("Service updated successfully");
        navigate("/admindashboard/deleteservice");
      })
      .catch((err) => {
        alert("Error while updating service");
      });
  };
  return (
    <main className={adminStyles.adminMain}>
      <section className={adminStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Edit Service</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mx-auto">
              <div className={adminStyles.bx_shadow}>
                <form onSubmit={updateServiceData}>
                  <div className="mb-4">
                    <input
                      type="text"
                      name="sname"
                      className="form-control"
                      placeholder="Service Name"
                      value={sname}
                      onChange={(e) => setSname(e.target.value)}
                    />
                  </div>
                  <div className="mb-4">
                    <textarea
                      className="form-control"
                      placeholder="Service Description"
                      value={sdesc}
                      onChange={(e) => setSdesc(e.target.value)}
                    ></textarea>
                  </div>
                  <div>
                    <input
                      type="submit"
                      value="Update Service"
                      className="btn btn-success"
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EditService;
