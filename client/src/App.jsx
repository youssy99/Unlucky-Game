// IMPORTO BOOTSTRAP CSS E JS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./components/Navbar";
import MainContent from "./components/MainContent";
import { Routes, Route } from "react-router";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<><MainContent/></>} />
        {/* <Route path="/login" element={<LoginForm />} /> 
        <Route path="/games" element={<PictureTable />}>
          <Route path="/demo" element={<PictureForm />} />
          <Route path="/howToPlay" element={<PictureForm />} />
        </Route>
        <Route path="/profile" element={<CaptionTable />}/>
        */}
      </Routes>
    </>
  );
}

export default App;
