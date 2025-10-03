import React, { useContext, useEffect, useState } from "react";
import { KeycloakContext } from "./KeycloakContext";
import { backendBaseUrl } from "./ApiConfig";

const Home = () => {
  let [apiResult, setApiResult] = useState("");
  let ranOnce = false;

  let fetchPublicApi = async () => {
    try {
      const response = await fetch(backendBaseUrl + "/home", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      setApiResult(await response.text());

      // setApiResult(response);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    if (ranOnce) return;

    fetchPublicApi();
    ranOnce = true;
  }, []);

  return (
    <>
      <h1 style={{ textAlign: "center" }}>Home</h1>
      <h4 style={{ textAlign: "center" }}>Public Route</h4>
      <h4 style={{ textAlign: "center" }}>{apiResult}</h4>
    </>
  );
};

export default Home;
