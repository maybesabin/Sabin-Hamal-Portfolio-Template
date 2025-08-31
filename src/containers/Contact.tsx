"use client"

import { socials } from "@/data/data"
import { fadeIn } from "../utils/animation"
import { motion } from "framer-motion"
import DivWrapper from "@/components/div-wrapper"

const Contact = () => {
    return (
        <DivWrapper
            delay={0.9}
            title="contact"
        >
            <div className="flex items-center gap-2 flex-wrap">
                {socials.map((item, idx) => (
                    <motion.a
                        initial={fadeIn.initial}
                        animate={fadeIn.animate}
                        viewport={fadeIn.viewport}
                        transition={{ ...fadeIn.transition, delay: 0.9 + 0.2 * idx }}
                        target="_blank"
                        href={item.link}
                        className="text-xs rounded-full bg-neutral-800 hover:bg-neutral-700 transition-all px-3 py-1"
                        key={idx}>
                        {item.title}
                    </motion.a>
                ))}
            </div>
        </DivWrapper>
    )
}

export default Contact