import React, { useState } from "react";
import adminStyles from "./adminStyles.module.css";
import axios from "axios";
const AddOffer = () => {
  const [oname, setOname] = useState("");
  const [odesc, setOdesc] = useState("");
  const addOfferData = (e) => {
    e.preventDefault();
    axios
      .post(`http://localhost:4000/offer`, {
        oname,
        odesc,
      })
      .then((res) => {
        alert("Offers added successfully");
        setOname("");
        setOdesc("");
      })
      .catch((err) => {
        alert("Error while Adding Offers");
      });
  };
  return (
    <main>
      <section>
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <div className={adminStyles.bx_shadow}>
                <form onSubmit={addOfferData}>
                  <div className="mb-4">
                    <input
                      type="text"
                      name="oname"
                      className="form-control"
                      placeholder="Offer Name"
                      value={oname}
                      onChange={(e) => setOname(e.target.value)}
                    />
                  </div>
                  <div className="mb-4">
                    <textarea
                      className="form-control"
                      placeholder="Offer Description"
                      value={odesc}
                      onChange={(e) => setOdesc(e.target.value)}
                    ></textarea>
                  </div>
                  <div>
                    <input
                      type="submit"
                      value="Add Offer"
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

export default AddOffer;
