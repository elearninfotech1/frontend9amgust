import React, { useEffect, useState } from "react";
import adminStyles from "./adminStyles.module.css";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
const EditSubService = () => {
  const [sname, setSname] = useState("");
  const [subsname, setSubsname] = useState("");
  const [subsdesc, setSubsdesc] = useState("");
  const { sid } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get(`http://localhost:4000/subservice/${sid}`)
      .then((res) => {
        setSname(res.data.sname);
        setSubsname(res.data.subsname);
        setSubsdesc(res.data.subsdesc);
      })
      .catch((err) => {
        alert("Error fetching Sub Services");
      });
  }, []);

  const updateSubServiceData = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:4000/subservice/${sid}`, {
        sname,
        subsname,
        subsdesc,
      })
      .then((res) => {
        alert("Sub Service updated successfully");
        navigate("/admindashboard/deletesubservice");
      })
      .catch((err) => {
        alert("Error while updating Sub Service");
      });
  };
  return (
    <main className={adminStyles.adminMain}>
      <section className={adminStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Edit Sub Service</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mx-auto">
              <div className={adminStyles.bx_shadow}>
                <form onSubmit={updateSubServiceData}>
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
                    <input
                      type="text"
                      name="subsname"
                      className="form-control"
                      placeholder="Sub Service Name"
                      value={subsname}
                      onChange={(e) => setSubsname(e.target.value)}
                    />
                  </div>
                  <div className="mb-4">
                    <textarea
                      className="form-control"
                      placeholder="Sub Service Description"
                      value={subsdesc}
                      onChange={(e) => setSubsdesc(e.target.value)}
                    ></textarea>
                  </div>
                  <div>
                    <input
                      type="submit"
                      value="Update Sub Service"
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

export default EditSubService;
