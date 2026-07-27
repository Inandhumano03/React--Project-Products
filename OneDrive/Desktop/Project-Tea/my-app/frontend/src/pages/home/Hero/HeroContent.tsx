import { Link } from "react-router-dom";

import Button from "../../../components/common/Button";

import HeroBadge from "./HeroBadge";
import HeroStats from "./HeroStats";
import { useNavigate } from "react-router-dom";
import {
    HERO_BUTTONS,
    HERO_CONTENT,
    HERO_STATS,
} from "./hero.utils";

const HeroContent = () => {
    const navigate = useNavigate();
    return (
        <div className="max-w-2xl">
            <HeroBadge>
                {HERO_CONTENT.badge}
            </HeroBadge>

            <h1
                className="
                    mt-8
                    whitespace-pre-line
                    text-5xl
                    font-black
                    leading-tight
                    text-white
                    lg:text-7xl
                "
            >
                {HERO_CONTENT.title}
            </h1>

            <p
                className="
                    mt-6
                    max-w-xl
                    text-lg
                    leading-8
                    text-zinc-300
                "
            >
                {HERO_CONTENT.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
                {HERO_BUTTONS.map((button) => (
                    <Button
                        onClick={() => {
                            if (button.href.startsWith("#")) {
                                document
                                    .getElementById(button.href.substring(1))
                                    ?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start",
                                    });
                            } else {
                                navigate(button.href);
                            }
                        }}
                    >
                        {button.text}
                    </Button>
                ))}
            </div>

            <HeroStats stats={HERO_STATS} />
        </div>
    );
};

export default HeroContent;