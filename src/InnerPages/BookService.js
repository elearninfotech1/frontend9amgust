import React from "react";
import innerStyles from "./innerStyles.module.css";
import { useState } from "react";
import axios from "axios";
const BookService = () => {
  const [sname, setSname] = useState("");
  const [subsname, setSubsname] = useState("");
  const [spname, setSpname] = useState("");
  const [cname, setCname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const addServiceData = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:4000/bookservice", {
        sname,
        subsname,
        spname,
        cname,
        email,
        phone,
        address,
      })
      .then((res) => {
        alert("Service Booked Successfully");
        setSname("");
        setSubsname("");
        setSpname("");
        setCname("");
        setEmail("");
        setPhone("");
        setAddress("");
      })
      .catch((err) => {
        alert("Error booking service");
      });
  };
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Book Service</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5`}>
        <div className="container">
          <div className="row">
            <div className="col-md-7 mx-auto">
              <form className={innerStyles.bx_shadow} onSubmit={addServiceData}>
                <div className="row">
                  <div className="col-md-6">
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
                  </div>
                  <div className="col-md-6">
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
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-4">
                      <input
                        type="text"
                        name="spname"
                        className="form-control"
                        placeholder="Service P.Name"
                        value={spname}
                        onChange={(e) => setSpname(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-4">
                      <input
                        type="text"
                        name="cname"
                        className="form-control"
                        placeholder="C.Name"
                        value={cname}
                        onChange={(e) => setCname(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-4">
                      <input
                        type="text"
                        name="email"
                        className="form-control"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-4">
                      <input
                        type="text"
                        name="phone"
                        className="form-control"
                        placeholder="Phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <div className="mb-4">
                      <textarea
                        name="address"
                        className="form-control"
                        placeholder="Message"
                        rows="5"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                      ></textarea>
                    </div>

                    <input
                      type="submit"
                      value="Book Service"
                      className="btn btn-success"
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default BookService;
