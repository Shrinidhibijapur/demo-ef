import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import BranchPage from "./pages/Branch";
import ServicesPage from "./pages/Services";
import ServicePage from "./pages/Service";
import About from "./pages/About";
import Membership from "./pages/Membership";
import Offers from "./pages/Offers";
import Gallery from "./pages/Gallery";
import { BlogIndex, BlogPost } from "./pages/Blog";
import Enquiry from "./components/Enquiry";
import { PrivacyPolicy, Terms } from "./pages/Legal";
import NotFound from "./pages/NotFound";
import ChristmasEffects from "./components/ChristmasEffects";
import "./christmas-home.css";

function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.main className="ef-christmas-home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.4 } }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
    >
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }
    // wait for the page transition to mount the new route, then jump to the anchor
    const t = setTimeout(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }, 300);
    return () => clearTimeout(t);
  }, [location.pathname, location.hash]);
    useEffect(() => {
    if (location.hash === "#enquiry") {
      window.dispatchEvent(new CustomEvent("open-enquiry"));
    }
  }, [location.hash]);

  return (
    <>
      <ChristmasEffects />
      <Nav />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/branches/:slug" element={<Page><BranchPage /></Page>} />
          <Route path="/services" element={<Page><ServicesPage /></Page>} />
          <Route path="/services/:slug" element={<Page><ServicePage /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/membership" element={<Page><Membership /></Page>} />
          <Route path="/blog" element={<Page><BlogIndex /></Page>} />
          <Route path="/blog/:slug" element={<Page><BlogPost /></Page>} />
          <Route path="/offers" element={<Page><Offers /></Page>} />
          <Route path="/gallery" element={<Page><Gallery /></Page>} />
          <Route path="/privacy-policy" element={<Page><PrivacyPolicy /></Page>} />
          <Route path="/terms-and-conditions" element={<Page><Terms /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <Enquiry />
    </>
  );
}
