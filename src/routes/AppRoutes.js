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
import Privacypolicy from "../pages/Privacypolicy";
import Disclaimer from "../pages/Disclaimer";
import AssetManagement from "../pages/AssetManagement";
import FintechAi from "../pages/FintechAi";
import InstitutionalEquities from "../pages/InstitutionalEquitites";
import StockBroking from "../pages/StockBroking";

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
                <Route path='/consumertrade' element = {<ConsumerTrade/>} />
                <Route path='/terms-and-condition' element = {<Termofuse/>} />
                <Route path='/pantonews' element = {<Pantonews/>} />
                <Route path='/privacy-policy' element = {<Privacypolicy/>} />
                <Route path='/disclaimer' element = {<Disclaimer/>} />
                <Route path='/asset-management' element = {<AssetManagement/>} />
                <Route path='/fintech-ai' element = {<FintechAi/>} />
                <Route path='/institutional-equities' element = {<InstitutionalEquities/>} />
                <Route path='/stock-broking' element = {<StockBroking/>} />
            </Routes>
        </>
    );
};

export default AppRoutes;