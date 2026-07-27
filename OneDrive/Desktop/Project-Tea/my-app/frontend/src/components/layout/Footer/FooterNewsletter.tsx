import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Mail } from "lucide-react";

import Button from "../../../components/common/Button";
import Input from "../../common/Input";

import type { FooterNewsletterProps } from "./footer.types";

const FooterNewsletter = ({
  onSubscribe,
}: FooterNewsletterProps) => {
  const [email, setEmail] = useState("");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setEmail(event.target.value);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!email.trim()) return;

    onSubscribe?.(email);

    setEmail("");
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-white text-center">
          Stay Updated
        </h3>

        <p className="text-sm leading-6 text-zinc-400 text-center">
          Subscribe to receive exclusive offers,
          seasonal specials, and coffee stories
          delivered straight to your inbox.
        </p>
      </div>

      {/* Newsletter Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <Input
          id="newsletter-email"
          label=""
          type="email"
          value={email}
          onChange={handleChange}
          leftIcon={<Mail className="h-5 w-5" />}
          autoComplete="email"
          required
        />

        <Button
          type="submit"
          variant="primary"
          className="w-full"
        >
          Subscribe
        </Button>
      </form>
    </div>
  );
};

export default FooterNewsletter;