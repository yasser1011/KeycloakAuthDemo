import React, { useContext, useEffect, useState } from "react";
import { KeycloakContext } from "./KeycloakContext";
import { backendBaseUrl } from "./ApiConfig";

const PrivatePage = () => {
  const { keycloak, authenticated, userInfo } = useContext(KeycloakContext);
  let ranOnce = false;
  let [apiResult, setApiResult] = useState("");

  let fetchPrivateApi = async () => {
    try {
      const response = await fetch(backendBaseUrl + "/user", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${keycloak.token}`,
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
    if (!authenticated || authenticated === null || !keycloak) return;
    if (ranOnce) return;

    fetchPrivateApi();
    ranOnce = true;
  }, [authenticated]);

  if (authenticated === null) {
    return <div>Loading...</div>;
  }
  if (!authenticated) return <h1>Not allowed</h1>;
  return (
    <>
      <h1 style={{ textAlign: "center" }}>PrivatePage</h1>
      <h4 style={{ textAlign: "center" }}>{apiResult}</h4>
      <h4 style={{ textAlign: "center" }}>User {JSON.stringify(userInfo)}</h4>
    </>
  );
};

export default PrivatePage;
