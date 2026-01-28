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
import InsightDetail from "../pages/insights/InsightDetail";

import ConsumerTrade from "../pages/industries/ConsumerTrade";
import IndustrialManufacturing from "../pages/industries/IndustrialManufacturing";
import EnergyMaterial from "../pages/industries/EnergyMaterial";
import Healthcare from "../pages/industries/Healthcare";
import DigitalTechnology from "../pages/industries/DigitalTechnology";
import BusinessServices from "../pages/industries/BusinessServices";

import AssetManagement from "../pages/businessverticals/AssetManagement";
import FintechAi from "../pages/businessverticals/FintechAi";
import InstitutionalEquities from "../pages/businessverticals/InstitutionalEquitites";
import InvestmentBanking from "../pages/businessverticals/InvestmentBanking";
import StockBroking from "../pages/businessverticals/StockBroking";

import Termofuse from "../pages/Termofuse";
import Pantonews from "../pages/Pantonews";
import Privacypolicy from "../pages/Privacypolicy";
import Disclaimer from "../pages/Disclaimer";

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
                <Route path="/leadership" element={<Leadership />} />

                {/* INDUSTRIES (L2) */}
                <Route path="/industries/consumer-trade" element={<ConsumerTrade />} />
                <Route path="/industries/industrial-manufacturing" element={<IndustrialManufacturing />} />
                <Route path="/industries/energy-material" element={<EnergyMaterial />} />
                <Route path="/industries/healthcare" element={<Healthcare />} />
                <Route path="/industries/digital-technology" element={<DigitalTechnology />} />
                <Route path="/industries/business-services" element={<BusinessServices />} />

                {/* BUSINESS VERTICALS (L2) */}
                <Route path="/business-verticals/investment-banking" element={<InvestmentBanking />} />
                <Route path="/business-verticals/asset-management" element={<AssetManagement />} />
                <Route path="/business-verticals/fintech-ai" element={<FintechAi />} />
                <Route path="/business-verticals/institutional-equities" element={<InstitutionalEquities />} />
                <Route path="/business-verticals/stock-broking" element={<StockBroking />} />

                {/* LEGAL / MISC */}
                <Route path="/terms-and-condition" element={<Termofuse />} />
                <Route path="/pantonews" element={<Pantonews />} />
                <Route path="/privacy-policy" element={<Privacypolicy />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/insights/:slug" element={<InsightDetail />} />
            </Routes>
        </>
    );
};

export default AppRoutes;
