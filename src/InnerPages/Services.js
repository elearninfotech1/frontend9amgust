import React from "react";
import innerStyles from "./innerStyles.module.css";

import { NavLink } from "react-router-dom";
import useCustomData from "./useCustomData";
const Services = () => {
  const data = useCustomData(`http://localhost:4000/service`);
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Services</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${innerStyles.aboutus}`}>
        <div className="container">
          <div className="row">
            {data.map((ser) => {
              return (
                <div className="col-md-3" key={ser._id}>
                  <div className={`${innerStyles.sbx_shadow} mb-4`}>
                    <h5>
                      <NavLink to={`/subservice/${ser._id}/${ser.sname}`}>
                        {ser.sname}
                      </NavLink>
                    </h5>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
