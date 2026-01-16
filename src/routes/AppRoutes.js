import React from "react";
import { Routes, Route } from "react-router-dom";
import Homepage from "../pages/Homepage";
import Insights from "../pages/Insights";
import Industries from "../pages/industries";
import ContactUs from "../pages/ContactUs";
import BusinessVerticals from "../pages/BusinessVerticals";
import Gallery from "../pages/Gallery";
import Carrers from "../pages/Carrers";
import About from "../pages/About";
import Leadership from "../pages/Leadership";
import InvestmentBanking from "../pages/InvestmentBanking";
import ConsumerTrade from "../pages/ConsumerTrade";
import Termofuse from "../pages/Termofuse";
import Pantonews from "../pages/Pantonews";

const AppRoutes = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/contactus" element={<ContactUs />} />
                <Route path="/industry" element={<Industries />} />
                <Route path="/insight" element={<Insights />} />
                <Route path="/carrers" element={<Carrers />} />
                <Route path="/businessverticals" element={<BusinessVerticals />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/about" element={<About />} />
                <Route path='/leadership' element = {<Leadership/>} />
                <Route path='/investment-banking' element = {<InvestmentBanking/>} />
                {/* <Route path='/consumerTrade' element = {<ConsumerTrade/>} /> */}
                <Route path='/terms-and-condition' element = {<Termofuse/>} />
                <Route path='/pantonews' element = {<Pantonews/>} />
            </Routes>
        </>
    );
};

export default AppRoutes;