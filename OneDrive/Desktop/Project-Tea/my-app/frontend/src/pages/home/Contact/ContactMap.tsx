import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

import type{ ContactMapProps } from "./contact.types";

const ContactMap = ({
    map,
}: ContactMapProps) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 30,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.5,
            }}
            className="mt-10"
        >
            {/* Header */}

            <div className="mb-5 flex items-center gap-3">
                <div
                    className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-xl
                        bg-amber-500/15
                        text-amber-400
                    "
                >
                    <MapPin size={20} />
                </div>

                <div>
                    <h3
                        className="
                            text-lg
                            font-semibold
                            text-black
                        "
                    >
                        {map.title}
                    </h3>

                    <p
                        className="
                            text-sm
                            text-zinc-400
                        "
                    >
                        Visit our café
                    </p>
                </div>
            </div>

            {/* Map */}

            <div
                className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    shadow-xl
                    backdrop-blur-xl
                "
            >
                <iframe
                    title={map.title}
                    src={map.embedUrl}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="
                        h-72
                        w-full
                        border-0
                    "
                />
            </div>
        </motion.div>
    );
};

export default ContactMap;

