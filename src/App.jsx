import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import PageNotFound from "./pages/404";
import ContactUs from "./pages/ContactUs";
import Layout from "./layouts/Layout";
import { useState } from "react";

function App() {
  const [shop, setShop] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <>
      <BrowserRouter>
        <Layout setIsOpen={setIsOpen} setShow={setShow}>
          <Routes>
            <Route
              index
              element={
                <Home
                  isOpen={isOpen}
                  setIsOpen={setIsOpen}
                  show={show}
                  setShow={setShow}
                  shop={shop}
                  setShop={setShop}
                />
              }
            />
            <Route
              path="/aboutus"
              element={
                <AboutUs
                  show={show}
                  setShow={setShow}
                  shop={shop}
                  setShop={setShop}
                  isOpen={isOpen}
                  setIsOpen={setIsOpen}
                />
              }
            />
            <Route
              path="/contactus"
              element={
                <ContactUs
                  show={show}
                  setShow={setShow}
                  isOpen={isOpen}
                  setIsOpen={setIsOpen}
                  shop={shop}
                  setShop={setShop}
                />
              }
            />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </>
  );
}

export default App;
