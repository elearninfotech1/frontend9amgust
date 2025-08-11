import React, { useState } from "react";
import adminStyles from "./adminStyles.module.css";
import axios from "axios";

const AddSubService = () => {
  const [sname, setSname] = useState("");
  const [subsname, setSubsname] = useState("");
  const [subsdesc, setSubsdesc] = useState("");

  const addSubServiceData = (e) => {
    e.preventDefault();
    axios
      .post(`http://localhost:4000/subservice`, {
        sname,
        subsname,
        subsdesc,
      })
      .then((res) => {
        alert("Sub Service added successfully");
        setSname("");
        setSubsname("");
        setSubsdesc("");
      })
      .catch((err) => {
        alert("Error while adding sub service");
      });
  };
  return (
    <main>
      <section>
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <div className={adminStyles.bx_shadow}>
                <form onSubmit={addSubServiceData}>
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
                      value="Add Sub Service"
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

export default AddSubService;
