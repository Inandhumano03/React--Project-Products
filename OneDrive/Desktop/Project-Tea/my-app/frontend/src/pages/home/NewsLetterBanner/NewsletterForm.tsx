import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { useState } from "react";

import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";

import type{
    NewsletterFormData,
    NewsletterFormProps,
} from "./newsletter.types";

const NewsletterForm = ({
    onSubmit,
}: NewsletterFormProps) => {
    const [formData, setFormData] =
        useState<NewsletterFormData>({
            email: "",
        });

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({
            email: event.target.value,
        });
    };

    const handleSubmit = (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        onSubmit?.(formData);

        setFormData({
            email: "",
        });
    };

    return (
        <motion.div
            initial={{
                opacity: 0,
                x: 40,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.5,
            }}
            className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-8
                shadow-2xl
                backdrop-blur-xl
            "
        >
            <div className="mb-8">
                <div
                    className="
                        mb-4
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        bg-amber-500/15
                        text-amber-400
                    "
                >
                    <Mail size={24} />
                </div>

                <h3
                    className="
                        text-2xl
                        font-bold
                        text-black
                    "
                >
                    Subscribe Today
                </h3>

                <p
                    className="
                        mt-2
                        leading-relaxed
                        text-zinc-400
                    "
                >
                    Join thousands of coffee lovers and
                    receive exclusive updates, offers, and
                    brewing inspiration.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >
                <Input
                    type="email"
                    name="email"
                    label="Email Address"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <Button
                    type="submit"
                    className="w-full"
                >
                    <span className="flex items-center justify-center gap-2">
                        Subscribe
                        <Send size={18} />
                    </span>
                </Button>
            </form>

            <p
                className="
                    mt-5
                    text-center
                    text-xs
                    leading-relaxed
                    text-zinc-500
                "
            >
                By subscribing, you agree to receive
                occasional emails. You can unsubscribe at
                any time.
            </p>
        </motion.div>
    );
};

export default NewsletterForm;