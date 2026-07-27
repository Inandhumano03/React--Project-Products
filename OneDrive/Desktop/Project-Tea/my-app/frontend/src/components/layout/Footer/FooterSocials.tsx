import IconButton from "../../../components/common/IconButton";

import type{ FooterSocialsProps } from "./footer.types";

const FooterSocials = ({
  socials,
}: FooterSocialsProps) => {
  return (
    <div className="flex items-center gap-3">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
        >
          <IconButton
            icon={social.icon}
            variant="glass"
            size="md"
          />
        </a>
      ))}
    </div>
  );
};

export default FooterSocials;