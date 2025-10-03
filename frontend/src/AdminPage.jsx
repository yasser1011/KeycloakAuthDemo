import React, { useContext, useEffect, useState } from "react";
import { KeycloakContext } from "./KeycloakContext";
import { backendBaseUrl } from "./ApiConfig";

const AdminPage = () => {
  const { keycloak, authenticated, userInfo } = useContext(KeycloakContext);
  let ranOnce = false;
  let [apiResult, setApiResult] = useState("");

  let fetchAdminApi = async () => {
    try {
      const response = await fetch(backendBaseUrl + "/admin", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${keycloak.token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      setApiResult(await response.text());
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    if (!authenticated || authenticated === null || !keycloak) return;
    if (ranOnce) return;
    if (!keycloak.hasRealmRole("admin")) return;

    fetchAdminApi();
    ranOnce = true;
  }, [authenticated]);

  if (authenticated === null) {
    return <div>Loading...</div>;
  }

  if (!authenticated) return <h1>Not allowed</h1>;
  if (!keycloak) return <h1>Not allowed</h1>;
  if (!keycloak.hasRealmRole("admin")) return <h1>Not allowed</h1>;

  return (
    <>
      <h1 style={{ textAlign: "center" }}>Admin</h1>
      <h4 style={{ textAlign: "center" }}>{apiResult}</h4>
      <h4 style={{ textAlign: "center" }}>User {JSON.stringify(userInfo)}</h4>
    </>
  );
};

export default AdminPage;
