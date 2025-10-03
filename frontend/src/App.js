import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PrivatePage from "./PrivatePage";
import Home from "./Home";
import Navbar from "./Navbar";
import { KeycloakProvider } from "./KeycloakContext";
import AdminPage from "./AdminPage";

function App() {
  return (
    <div>
      <KeycloakProvider>
        <Navbar />
        <BrowserRouter>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/private" element={<PrivatePage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </BrowserRouter>
      </KeycloakProvider>
    </div>
  );
}

export default App;
