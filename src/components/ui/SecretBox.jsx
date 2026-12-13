import React from "react";
import { motion } from "motion/react";
import { LuCopy } from "react-icons/lu";

// ルームのパスワード表示（コピーボタン付き）
const SecretBox = ({ note, rows, onCopy }) => (
    <motion.div
        className="secret-box"
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
        <p className="secret-box__note">{note}</p>
        {rows.map((row, i) => (
            <motion.div
                key={row.label}
                className="secret-row"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
            >
                <span className="secret-row__label">{row.label}:</span>
                <span className="secret-row__value">{row.value}</span>
                <motion.button
                    type="button"
                    className="btn btn--ghost btn--sm btn--icon"
                    onClick={() => onCopy(row.value)}
                    whileTap={{ scale: 0.85 }}
                    aria-label={`${row.label} をコピー`}
                >
                    <LuCopy />
                </motion.button>
            </motion.div>
        ))}
    </motion.div>
);

export default SecretBox;
