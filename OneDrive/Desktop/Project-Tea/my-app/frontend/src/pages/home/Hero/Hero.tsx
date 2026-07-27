import Container from "../../../components/common/Container";

import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

const Hero = () => {
    return (
        <section
            className="
        relative
        flex
        min-h-screen
        items-center
        overflow-hidden
        bg-[#0F0C0A]
        pt-20
    "
        >
                <div
                    className="
                grid
                items-center
                gap-16
                lg:grid-cols-2
                px-4
            "
                >
                    <HeroContent />
                    <HeroImage />
                </div>
        </section>
    );
};

export default Hero;