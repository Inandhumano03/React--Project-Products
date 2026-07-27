import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { useState } from "react";

import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";

import type {
    ContactFormData,
    ContactFormProps,
} from "./contact.types";

const ContactForm = ({
    onSubmit,
}: ContactFormProps) => {
    const [formData, setFormData] =
        useState<ContactFormData>({
            name: "",
            email: "",
            subject: "",
            message: "",
        });

    const handleChange = (
        event: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement
        >
    ) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        onSubmit?.(formData);

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
        });
    };

    return (
        <motion.div
            initial={{
                opacity: 0,
                x: 60,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.8,
            }}
            className="
                relative
                overflow-hidden
                rounded-[32px]
                border
                border-zinc-200
                bg-white
                p-10
                shadow-2xl
            "
        >
            {/* Background Glow */}

            <div
                className="
                    absolute
                    -top-24
                    -right-24
                    h-72
                    w-72
                    rounded-full
                    bg-amber-500/10
                    blur-[120px]
                "
            />

            <div
                className="
                    absolute
                    -bottom-20
                    -left-20
                    h-60
                    w-60
                    rounded-full
                    bg-orange-500/10
                    blur-[100px]
                "
            />

            {/* Header */}

            <div className="relative z-10">
                <div
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-amber-500/20
                        bg-amber-500/10
                        px-4
                        py-2
                        text-sm
                        font-semibold
                        text-amber-600
                    "
                >
                    <Sparkles size={16} />

                    CONTACT US
                </div>

                <h3
                    className="
                        mt-6
                        text-4xl
                        font-black
                        leading-tight
                        text-zinc-900
                    "
                >
                    Let's Brew Something

                    <span
                        className="
                            block
                            bg-gradient-to-r
                            from-amber-500
                            via-orange-500
                            to-yellow-500
                            bg-clip-text
                            text-transparent
                        "
                    >
                        Amazing Together
                    </span>
                </h3>

                <p
                    className="
                        mt-5
                        max-w-lg
                        text-lg
                        leading-8
                        text-zinc-600
                    "
                >
                    Whether you have a question,
                    feedback, or simply want to
                    connect with us, we'd love to
                    hear from you.
                </p>
            </div>

            {/* Form */}

            <form
                onSubmit={handleSubmit}
                className="
                    relative
                    z-10
                    mt-10
                    space-y-7
                "
            >
                <Input
                    variant="light"
                    label="Full Name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <Input
                    variant="light"
                    type="email"
                    label="Email Address"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <Input
                    variant="light"
                    label="Subject"
                    name="subject"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                />
                                {/* Message */}

                <div>
                    <label
                        htmlFor="message"
                        className="
                            mb-3
                            block
                            text-sm
                            font-semibold
                            tracking-wide
                            text-zinc-800
                        "
                    >
                        Message
                    </label>

                    <textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us how we can help you..."
                        required
                        className="
                            w-full
                            resize-none
                            rounded-3xl
                            border
                            border-zinc-300
                            bg-white
                            px-5
                            py-4
                            text-zinc-900
                            placeholder:text-zinc-500
                            transition-all
                            duration-300
                            hover:border-zinc-400
                            focus:border-amber-400
                            focus:ring-4
                            focus:ring-amber-400/20
                            focus:outline-none
                        "
                    />
                </div>

                {/* Divider */}

                <div
                    className="
                        h-px
                        bg-gradient-to-r
                        from-transparent
                        via-zinc-300
                        to-transparent
                    "
                />

                {/* Submit Button */}

                <Button
                    type="submit"
                    className="
                        group
                        w-full
                        rounded-2xl
                        py-4
                        text-lg
                        font-semibold
                        shadow-xl
                        shadow-amber-500/20
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:shadow-amber-500/40
                    "
                >
                    <span
                        className="
                            flex
                            items-center
                            justify-center
                            gap-3
                        "
                    >
                        Send Message

                        <Send
                            size={20}
                            className="
                                transition-transform
                                duration-300
                                group-hover:translate-x-1
                            "
                        />
                    </span>
                </Button>

                {/* Footer */}

                <p
                    className="
                        text-center
                        text-sm
                        text-zinc-500
                    "
                >
                    We usually reply within{" "}
                    <span
                        className="
                            font-semibold
                            text-amber-500
                        "
                    >
                        24 hours
                    </span>
                </p>
            </form>
        </motion.div>
    );
};

export default ContactForm;