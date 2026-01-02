import React from "react";
import { Routes, Route } from "react-router-dom";
import Homepage from "../pages/Homepage";
import Insights from "../pages/Insights";
import Industries from "../pages/industries";
import ContactUs from "../pages/ContactUs";
import BusinessVerticals from "../pages/BusinessVerticals";
import Gallery from "../pages/Gallery";

import About from "../pages/About";

const AppRoutes = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/contactus" element={<ContactUs />} />
                <Route path="/industry" element={<Industries />} />
                <Route path="/insight" element={<Insights />} />
                <Route path="/businessVerticals" element={<BusinessVerticals />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/about" element={<About />} />
            </Routes>
        </>
    );
};

export default AppRoutes;