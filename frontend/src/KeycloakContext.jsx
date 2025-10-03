import React, { createContext, useContext, useEffect, useState } from "react";
import { keycloak } from "./Keycloak.js";

// 1. Create a Context
export const KeycloakContext = createContext(null);

// 2. Create a Provider Component
export function KeycloakProvider({ children }) {
  const [keycloakInstance, setKeycloakInstance] = useState(null);
  const [authenticated, setAuthenticated] = useState(null);
  const [userInfo, setUserInfo] = useState(null);

  let ranOnce = false;

  const fetchUserInfo = async () => {
    try {
      let userInfoRes = await keycloak.loadUserInfo();
      setUserInfo(userInfoRes);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!ranOnce) {
      keycloak
        .init({ onLoad: "check-sso" })
        .then((authenticated) => {
          console.log("Authenticated?", authenticated);
          setKeycloakInstance(keycloak);
          setAuthenticated(authenticated);
          fetchUserInfo();
        })
        .catch((e) => console.log(e));
      ranOnce = true;
    }
  }, []);

  useEffect(() => {
    if (!keycloakInstance) return;
    if (!authenticated) return;

    const refreshInterval = setInterval(() => {
      keycloak
        .updateToken(70) // refresh if token will expire in 70 seconds
        .then((refreshed) => {
          if (refreshed) {
            console.log("Token refreshed");
          }
        })
        .catch(() => {
          console.warn("Failed to refresh token");
          keycloak.logout();
        });
    }, 6000); // check every 6 seconds (you can increase this)

    return () => clearInterval(refreshInterval);
  }, [keycloakInstance]);

  return (
    <KeycloakContext.Provider
      value={{ keycloak: keycloakInstance, authenticated, userInfo }}
    >
      {children}
    </KeycloakContext.Provider>
  );
}
