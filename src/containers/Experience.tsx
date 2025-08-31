"use client"

import DivWrapper from "@/components/div-wrapper"
import { experience } from "@/data/data"
import { fadeIn } from "@/utils/animation"
import { motion } from "framer-motion"
import { Building2, Calendar } from "lucide-react"

const Experience = () => {
    return (
        <DivWrapper
            title="experience"
            delay={0.7}
        >
            {experience.map((company, idx) => (
                <motion.div
                    initial={fadeIn.initial}
                    animate={fadeIn.animate}
                    transition={{ ...fadeIn.transition, delay: 0.7 + idx * 0.2 }}
                    key={idx}
                    className="w-full border rounded-xl p-4"
                >
                    <div className="w-full flex items-center justify-between">
                        <h3 className="md:text-sm text-xs font-medium">
                            {company.role}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-neutral-400">
                            <Calendar className="md:size-3.5 size-2" />
                            <span>{company.date}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-neutral-400">
                        <Building2 className="md:size-4.5 size-3" />
                        <span className="text-xs">
                            <a href="#" className="hover:text-white transition-all">E-pravidi</a>
                            &nbsp;{company.companyAddress}
                        </span>
                    </div>
                </motion.div>
            ))}
        </DivWrapper>
    )
}

export default Experience