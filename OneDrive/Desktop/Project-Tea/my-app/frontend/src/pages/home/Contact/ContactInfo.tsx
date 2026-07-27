import ContactCard from "./ContactCard";
import ContactMap from "./ContactMap";
import ContactSocials from "./ContactSocials";

import type{ ContactInfoProps } from "./contact.types";

const ContactInfo = ({
    info,
    socials,
    map,
}: ContactInfoProps) => {
    return (
        <div
            className="
                flex
                flex-col
                justify-center
            "
        >
            {/* Contact Cards */}

            <div className="space-y-5">
                {info.map((item) => (
                    <ContactCard
                        key={item.id}
                        item={item}
                    />
                ))}
            </div>

            {/* Social Links */}

            <ContactSocials
                socials={socials}
            />

            {/* Map */}

            <ContactMap
                map={map}
            />
        </div>
    );
};

export default ContactInfo;