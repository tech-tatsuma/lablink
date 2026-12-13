import React from "react";
import { motion } from "motion/react";
import { stagger, popIn, fadeUp } from "./motion";

// 認証系フォームのカード（中身が順番にふわっと表示される）
const AuthCard = ({ icon: Icon, title, children }) => (
    <motion.div
        className="auth-card"
        variants={stagger}
        initial="hidden"
        animate="show"
    >
        {Icon && (
            <motion.div
                className="auth-card__icon"
                variants={popIn}
                whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
            >
                <Icon />
            </motion.div>
        )}
        <motion.h1 className="auth-card__title" variants={fadeUp}>
            {title}
        </motion.h1>
        {children}
    </motion.div>
);

export default AuthCard;
