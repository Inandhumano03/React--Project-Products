import Container from "../../common/Container";

import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import FooterNewsletter from "./FooterNewsletter";
import FooterSocials from "./FooterSocials";
import FooterBottom from "./FooterBottom";

import {
  FOOTER_LINKS,
  FOOTER_SOCIALS,
} from "./footer.utils";

const Footer = () => {
  const handleSubscribe = (email: string) => {
    // TODO:
    // Replace with Newsletter API
    console.log("Newsletter:", email);
  };

  return (
    <footer
      className="
        mt-auto
        border-t
        border-white/10
        bg-[#0F0C0A]
        text-white
      "
    >
      <Container>
        <div className="py-20">
          {/* Top Section */}

          <div
            className="
              grid
              gap-12
              lg:grid-cols-12
            "
          >
            {/* Brand */}

            <div className="lg:col-span-4">
              <FooterBrand />
            </div>

            {/* Links */}

            <div
              className="
                grid
                grid-cols-1
                gap-10
                sm:grid-cols-3
                lg:col-span-5
              "
            >
              <FooterLinks
                sections={FOOTER_LINKS}
              />
            </div>

            {/* Newsletter */}

            <div className="lg:col-span-3">
              <FooterNewsletter
                onSubscribe={
                  handleSubscribe
                }
              />
            </div>
          </div>

          {/* Social Icons */}

          <div className="mt-12">
            <FooterSocials
              socials={FOOTER_SOCIALS}
            />
          </div>

          {/* Bottom */}

          <div className="mt-10">
            <FooterBottom />
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;