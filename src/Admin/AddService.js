import React, { useState } from "react";
import adminStyles from "./adminStyles.module.css";
import axios from "axios";
const AddService = () => {
  const [sname, setSname] = useState("");
  const [sdesc, setSdesc] = useState("");
  const addServiceData = (e) => {
    e.preventDefault();
    axios
      .post(`http://localhost:4000/service`, {
        sname,
        sdesc,
      })
      .then((res) => {
        alert("Service added successfully");
        setSname("");
        setSdesc("");
      })
      .catch((err) => {
        alert("Error while adding service");
      });
  };
  return (
    <main>
      <section>
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <div className={adminStyles.bx_shadow}>
                <form onSubmit={addServiceData}>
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
                      value="Add Service"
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

export default AddService;
