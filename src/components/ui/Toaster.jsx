import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LuCheck, LuInfo, LuX } from "react-icons/lu";
import { subscribeToast } from "./toast";

const ICONS = { success: LuCheck, error: LuX, info: LuInfo };

const Toaster = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        return subscribeToast((item) => {
            setItems((prev) => [...prev, item]);
            setTimeout(() => {
                setItems((prev) => prev.filter((x) => x.id !== item.id));
            }, 3200);
        });
    }, []);

    return (
        <div className="toaster" role="status" aria-live="polite">
            <AnimatePresence>
                {items.map((item) => {
                    const Icon = ICONS[item.type] || LuInfo;
                    return (
                        <motion.div
                            layout
                            key={item.id}
                            className={`toast toast--${item.type}`}
                            initial={{ opacity: 0, y: -24, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                            transition={{ type: "spring", stiffness: 400, damping: 28 }}
                            onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                        >
                            <span className="toast__icon"><Icon /></span>
                            <span>{item.message}</span>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
    );
};

export default Toaster;
