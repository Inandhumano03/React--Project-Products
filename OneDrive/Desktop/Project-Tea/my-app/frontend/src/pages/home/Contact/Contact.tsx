import { motion } from "framer-motion";

import Container from "../../../components/common/Container";
import SectionTitle from "../../../components/common/SectionTitle";

import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

import {
    CONTACT_CONTENT,
    CONTACT_DECORATIONS,
    CONTACT_INFO,
    CONTACT_MAP,
    CONTACT_SOCIALS,
} from "./contact.utils";

import type{
    ContactFormData,
    ContactProps,
} from "./contact.types";

const Contact = ({
    info = CONTACT_INFO,
    socials = CONTACT_SOCIALS,
}: ContactProps) => {
    const handleSubmit = (data: ContactFormData) => {
        // Future API Integration
        console.log(data);
    };

    return (
        <section
            id="contact"
            className="
                relative
                overflow-hidden
                py-24
            "
        >
            {/* Background Decorations */}

            {CONTACT_DECORATIONS.map((decoration) => (
                <motion.div
                    key={decoration.id}
                    animate={{
                        y: [0, -12, 0],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className={`
                        absolute
                        pointer-events-none
                        ${decoration.className}
                    `}
                >
                    {decoration.icon}
                </motion.div>
            ))}

            <Container>
                {/* Section Heading */}

                <SectionTitle
                    badge={CONTACT_CONTENT.badge}
                    title={CONTACT_CONTENT.title}
                    subtitle={CONTACT_CONTENT.subtitle}
                />

                {/* Main Layout */}

                <div
                    className="
                        mt-16
                        grid
                        gap-16
                        lg:grid-cols-2
                    "
                >
                    <ContactInfo
                        info={info}
                        socials={socials}
                        map={CONTACT_MAP}
                    />

                    <ContactForm
                        onSubmit={handleSubmit}
                    />
                </div>
            </Container>
        </section>
    );
};

export default Contact;