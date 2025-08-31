"use client"

import { motion } from "framer-motion"
import { fadeIn } from "../utils/animation"
import { skills } from "@/data/data"
import DivWrapper from "@/components/div-wrapper"
import Image from "next/image"

const Skills = () => {

    return (
        <DivWrapper
            title="skills"
            delay={0.6}
        >
            <div className="w-full flex flex-wrap gap-2">
                {skills.map((item, idx) => (
                    <motion.div
                        initial={fadeIn.initial}
                        animate={fadeIn.animate}
                        transition={{ ...fadeIn.transition, delay: 0.65 + idx * 0.09 }}
                        key={idx} className="border-neutral-800 border cursor-pointer hover:bg-neutral-700 transition-all rounded-lg px-2 py-1.5 flex items-center gap-2">
                        <Image
                            className="md:size-[15px] size-[10px]"
                            height={600}
                            width={600}
                            alt={item.title}
                            src={item.icon}
                        />
                        <h3 className="text-xs">{item.title}</h3>
                    </motion.div>
                ))}
            </div>
        </DivWrapper>
    )
}

export default Skills