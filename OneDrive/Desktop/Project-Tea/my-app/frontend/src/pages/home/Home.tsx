import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Hero from "./Hero";
import FeaturedProducts from "./FeaturedProducts";
import Categories from "./Categories";
import WhyChooseUs from "./WhyChooseUs";
import About from "./About";
import Testimonials from "./Testimonials";
import Gallery from "./Gallery";
import CTASection from "./CTASection";
import Contact from "./Contact";
import NewsletterBanner from "./NewsLetterBanner";

const Home = () => {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) return;

        const id = location.hash.replace("#", "");

        const timer = setTimeout(() => {
            const element = document.getElementById(id);

            if (element) {
                element.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        }, 100);

        return () => clearTimeout(timer);
    }, [location]);

    return (
        <>
            <section id="home">
                <Hero />
            </section>

            <section id="featured-products">
                <FeaturedProducts />
            </section>

            <section id="categories">
                <Categories />
            </section>

            <section id="why-choose-us">
                <WhyChooseUs />
            </section>

            <section id="about">
                <About />
            </section>

            <section id="testimonials">
                <Testimonials />
            </section>

            <section id="gallery">
                <Gallery />
            </section>

            <section id="cta">
                <CTASection />
            </section>

            <section id="contact">
                <Contact />
            </section>

            <section id="newsletter">
                <NewsletterBanner />
            </section>
        </>
    );
};

export default Home;