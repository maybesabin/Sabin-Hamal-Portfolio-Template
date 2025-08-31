"use client"

import { motion } from "framer-motion"
import { fadeIn } from "../utils/animation"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/data/data"
import DivWrapper from "@/components/div-wrapper"

const Projects = () => {
    return (
        <DivWrapper
            title="projects"
            delay={0.8}
        >
            <div className="flex flex-col items-start gap-4 w-full relative">
                {projects.map((item, idx) => (
                    <motion.div
                        initial={fadeIn.initial}
                        animate={fadeIn.animate}
                        transition={{ ...fadeIn.transition, delay: 0.8 + 0.15 * idx }}
                        className="flex items-end justify-between w-full"
                        key={idx}
                    >
                        <div className="flex items-center">
                            <div className="bg-neutral-800 rounded-lg p-2 md:text-sm text-xs">
                                {item.icon}
                            </div>
                            <div className="flex flex-col items-start">
                                <a
                                    href={item.livePreview}
                                    target="_blank"
                                    className="hover:bg-neutral-800 ml-2 px-2 py-0.5 rounded-full cursor-pointer group lowercase md:text-sm text-xs flex items-center gap-1">
                                    <span>{item.title}</span>
                                    <ArrowUpRight className="group-hover:-mt-0.5 group-hover:ml-0.5 transition-all" size={'15px'} />
                                </a>
                                <p className="pl-4 text-neutral-500 text-xs lowercase">{item.description}</p>
                            </div>
                        </div>
                        {item.sourceCode &&
                            <a
                                href={item.sourceCode}
                                target="_blank"
                                className="text-xs text-neutral-500 hover:text-white transition-all">
                                code
                            </a>
                        }
                    </motion.div>
                ))}
            </div>
        </DivWrapper>
    )
}

export default Projects