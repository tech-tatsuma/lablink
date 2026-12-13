import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { LuArrowLeft } from "react-icons/lu";
import Footer from "./Footer";

// 研究室内ボード・在室状況ページの共通レイアウト
const BoardLayout = ({ label, icon: Icon, backTo, children }) => (
    <div className="board">
        <header className="board-bar">
            {backTo ? (
                <motion.div whileTap={{ scale: 0.92 }}>
                    <Link to={backTo} className="btn btn--ghost btn--sm">
                        <LuArrowLeft />
                        <span>Dashboard</span>
                    </Link>
                </motion.div>
            ) : (
                <span className="pub-brand">
                    <img src="/img/takemura-lab-logo_.png" alt="" />
                </span>
            )}
            <div className="board-bar__label">
                {Icon && <Icon />}
                <span>{label}</span>
            </div>
        </header>
        <main className="board-main">{children}</main>
        <Footer />
    </div>
);

export default BoardLayout;
