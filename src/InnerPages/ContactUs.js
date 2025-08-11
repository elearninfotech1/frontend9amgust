import React from "react";
import innerStyles from "./innerStyles.module.css";
import { useState } from "react";
import axios from "axios";
const ContactUs = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const addServiceData = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:4000/contactus", {
        name,
        email,
        phone,
        subject,
        message,
      })
      .then((res) => {
        alert(res.data);
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
      })
      .catch((err) => {
        alert("Error Unable to Send Email");
      });
  };
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Contact Us</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5`}>
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <form className={innerStyles.bx_shadow} onSubmit={addServiceData}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-4">
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </div>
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
                </div>
                <div className="row">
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
                  <div className="col-md-6">
                    <div className="mb-4">
                      <input
                        type="text"
                        name="subject"
                        className="form-control"
                        placeholder="Subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <div className="mb-4">
                      <textarea
                        name="message"
                        className="form-control"
                        placeholder="Message"
                        rows="3"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      ></textarea>
                    </div>

                    <input
                      type="submit"
                      value="Send Message"
                      className="btn btn-success"
                    />
                  </div>
                </div>
              </form>
            </div>
            <div className="col-md-1"></div>
            <div className="col-md-4">
              <h5 className="mb-3">ELearn Infotech</h5>
              <div>
                <p>Plot Number 40, Level 3</p>
                <p>Second Floor, Vittal Rao Nagar,</p>
                <p> Madhapur, Hyderabad</p>
                <p>Telangana 500081</p>
                <p>+91 8464025086</p>
                <p>info[@]elearninfotech[.]com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.325685046523!2d78.3821418749361!3d17.444119183452813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91ed2dea4c17%3A0xd49a55db035ba737!2sElearn%20Infotech%20-%20MERN%20Java%20Python%20Fullstack%20%7C%20UI%20Development%20React%20JS%20%7C%20PHP%20Web%20Development%20UI%20UX%20Courses%20Training%20Hyderabad!5e0!3m2!1sen!2sin!4v1754368103208!5m2!1sen!2sin"></iframe>
      </section>
    </main>
  );
};

export default ContactUs;
