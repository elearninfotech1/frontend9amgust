import React, { useEffect, useState } from "react";
import innerStyles from "./innerStyles.module.css";
import axios from "axios";
import { NavLink, useParams } from "react-router-dom";
import useCustomData from "./useCustomData";
const SubService = () => {
  const { sid, snamedata } = useParams();
  const data = useCustomData(`http://localhost:4000/service/${sid}`);
  const data1 = useCustomData(
    `http://localhost:4000/subservicename/${snamedata}`
  );
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>{data.sname}</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${innerStyles.aboutus}`}>
        <div className="container">
          <div className="row">
            <p>{data.sdesc}</p>
            <div className="my-3">
              <div className="row">
                {data1.map((item) => (
                  <div className="col-md-3" key={item._id}>
                    <div className={`${innerStyles.sbx_shadow} mb-4`}>
                      <h5>
                        <NavLink to="">{item.subsname}</NavLink>
                      </h5>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SubService;
