import React, { useContext } from "react";
import "./App.css";
import { KeycloakContext } from "./KeycloakContext";

const Navbar = () => {
  const { keycloak, authenticated } = useContext(KeycloakContext);
  console.log(keycloak);
  return (
    <header>
      <div className="container">
        <div id="logo">Keycloak Demo</div>
        <nav>
          <ul className="nav-links">
            <li>
              <a href="/">Home</a>
            </li>
            <li>{authenticated ? <a href="/private">Private</a> : ""}</li>
            <li>
              {keycloak && keycloak.hasRealmRole("admin") ? (
                <a href="/admin">Admin</a>
              ) : (
                ""
              )}
            </li>
            <li>
              {authenticated ? (
                <a>
                  <button
                    onClick={() =>
                      keycloak.logout({
                        redirectUri: window.location.origin,
                      })
                    }
                  >
                    Logout
                  </button>
                </a>
              ) : (
                <a>
                  <button onClick={() => keycloak.login()}>Login</button>
                </a>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
