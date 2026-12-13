import React from "react";
import { motion } from "motion/react";
import AnimatedNumber from "../ui/AnimatedNumber";
import { fadeUp } from "../ui/motion";
import { yen } from "../ui/format";

// 金額を表示するカード（数値がカウントアップする）
const StatCard = ({ label, value, icon: Icon, tone = "primary" }) => (
    <motion.div
        variants={fadeUp}
        className={`card stat stat--${tone}`}
        whileHover={{ y: -4, boxShadow: "0 24px 50px -22px rgba(36, 30, 110, 0.4)" }}
        transition={{ type: "spring", stiffness: 400, damping: 24 }}
    >
        <motion.div
            className="stat__icon"
            whileHover={{ rotate: [0, -12, 12, 0], transition: { duration: 0.5 } }}
        >
            <Icon />
        </motion.div>
        <div style={{ minWidth: 0 }}>
            <div className="stat__label">{label}</div>
            <div className="stat__value">
                <AnimatedNumber value={value} format={yen} />
            </div>
        </div>
    </motion.div>
);

export default StatCard;
