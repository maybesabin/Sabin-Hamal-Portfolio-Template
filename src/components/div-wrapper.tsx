"use client"

import { ReactNode } from "react";
import { motion } from "framer-motion"
import { fadeUp } from "@/utils/animation";

interface DivWrapperProps {
    delay?: number;
    title: string;
    children: ReactNode
}

const DivWrapper = ({
    delay,
    title,
    children
}: DivWrapperProps) => {
    return (
        <motion.div
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ ...fadeUp.transition, delay }}
            className="flex flex-col items-start gap-2 mt-4"
        >
            <h2 className="text-sm mb-1">{title}</h2>
            {children}
        </motion.div>
    )
}

export default DivWrapper