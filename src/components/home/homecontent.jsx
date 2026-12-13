// ホーム画面
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { LuLogIn, LuUserPlus } from "react-icons/lu";
import PublicLayout from "../ui/PublicLayout";

const SPLASH_KEY = "lablink_splash_shown";
const TITLE = "Takemura Lab";

const Homecontent = () => {
    // スプラッシュはセッション中に一度だけ表示する
    const [isSplashScreenVisible, setIsSplashScreenVisible] = useState(
        () => sessionStorage.getItem(SPLASH_KEY) !== "1"
    );

    useEffect(() => {
        if (!isSplashScreenVisible) return undefined;
        const timer = setTimeout(() => setIsSplashScreenVisible(false), 2800);
        return () => clearTimeout(timer);
    }, [isSplashScreenVisible]);

    useEffect(() => {
        if (!isSplashScreenVisible) sessionStorage.setItem(SPLASH_KEY, "1");
    }, [isSplashScreenVisible]);

    return (
        <>
            <AnimatePresence>
                {isSplashScreenVisible && (
                    <motion.div
                        className="splash"
                        onClick={() => setIsSplashScreenVisible(false)}
                        exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="splash__inner">
                            {[0, 1, 2].map((i) => (
                                <motion.span
                                    key={i}
                                    className="splash__pulse"
                                    initial={{ scale: 0.6, opacity: 0.8 }}
                                    animate={{ scale: 1.6, opacity: 0 }}
                                    transition={{ duration: 2.2, delay: 0.4 + i * 0.5, repeat: Infinity, ease: "easeOut" }}
                                />
                            ))}
                            <motion.img
                                src="/img/takemura-lab-logo.png"
                                alt="武村研究室のロゴ"
                                initial={{ scale: 0.1, opacity: 0, rotate: -25 }}
                                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.1 }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!isSplashScreenVisible && (
                <PublicLayout>
                    <div className="hero">
                        <motion.div
                            className="hero__logo-wrap"
                            initial={{ opacity: 0, scale: 0.7, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ type: "spring", stiffness: 160, damping: 16 }}
                        >
                            <span className="hero__ring" aria-hidden="true" />
                            <motion.img
                                className="hero__logo"
                                src="/img/takemura-lab-logo_.png"
                                alt="武村研究室のロゴ"
                                animate={{ y: [0, -12, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            />
                        </motion.div>

                        <h1 className="hero__title lab-title" aria-label={TITLE}>
                            {TITLE.split("").map((ch, i) => (
                                <motion.span
                                    key={i}
                                    aria-hidden="true"
                                    initial={{ opacity: 0, y: 40, rotateX: -90 }}
                                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.25 + i * 0.045 }}
                                >
                                    {ch === " " ? " " : ch}
                                </motion.span>
                            ))}
                        </h1>

                        <motion.div
                            className="hero__actions"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, type: "spring", stiffness: 200, damping: 20 }}
                        >
                            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}>
                                <Link to="/login" className="btn btn--primary btn--lg">
                                    <LuLogIn />
                                    ログイン
                                </Link>
                            </motion.div>
                            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}>
                                <Link to="/signup" className="btn btn--ghost btn--lg">
                                    <LuUserPlus />
                                    アカウント作成
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </PublicLayout>
            )}
        </>
    );
};

export default Homecontent;
