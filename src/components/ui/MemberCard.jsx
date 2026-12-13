import React from "react";
import { motion } from "motion/react";
import { popIn } from "./motion";

// メンバーの在室状況カード
const MemberCard = ({ name, atOffice, size = "md", onClick, extra }) => {
    const clickable = typeof onClick === "function";
    const initial = (name || "?").trim().charAt(0) || "?";
    const statusText = atOffice ? "at office" : "not office";

    return (
        <motion.div
            layout
            variants={popIn}
            className={[
                "member",
                atOffice ? "member--in" : "member--out",
                size === "lg" ? "member--lg" : "",
                clickable ? "member--clickable" : "",
            ].join(" ")}
            onClick={onClick}
            role={clickable ? "button" : undefined}
            tabIndex={clickable ? 0 : undefined}
            onKeyDown={clickable ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } } : undefined}
            whileHover={{ y: -4, transition: { type: "spring", stiffness: 400, damping: 22 } }}
            whileTap={clickable ? { scale: 0.95 } : { scale: 0.98 }}
        >
            <span className="member__shine" aria-hidden="true" />
            <motion.div
                className="member__avatar"
                key={String(atOffice)}
                initial={{ rotate: -20, scale: 0.6 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 16 }}
            >
                {initial}
            </motion.div>
            <div className="member__info">
                <div className="member__name">{name}</div>
                {extra ? (
                    <div className="member__extra">{extra}</div>
                ) : (
                    <div className="member__status">
                        <span className="dot" aria-hidden="true" />
                        {statusText}
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default MemberCard;
