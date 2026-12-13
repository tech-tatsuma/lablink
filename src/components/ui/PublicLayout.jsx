import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { LuDoorOpen, LuKeyRound, LuUserPlus, LuLogIn, LuMenu, LuX } from "react-icons/lu";
import Footer from "./Footer";
import { stagger, fadeUp } from "./motion";

export const PUBLIC_LINKS = [
    { to: "/roomcreate", label: "部屋の作成", icon: LuDoorOpen },
    { to: "/roomcheck", label: "部屋情報の確認", icon: LuKeyRound },
    { to: "/signup", label: "アカウント作成", icon: LuUserPlus },
    { to: "/login", label: "ログイン", icon: LuLogIn, cta: true },
];

// ホーム・認証系ページ共通のレイアウト（ナビゲーション＋動く背景）
const PublicLayout = ({ children, showLinks = true }) => {
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    return (
        <div className="pub">
            <div className="pub-bg" aria-hidden="true">
                <span className="blob blob--1" />
                <span className="blob blob--2" />
                <span className="blob blob--3" />
                <div className="pub-grid" />
            </div>

            <header className="pub-nav">
                <Link to="/" className="pub-brand">
                    <img src="/img/takemura-lab-logo_.png" alt="" />
                    <span>武村研究室</span>
                </Link>

                {showLinks && (
                    <>
                        <nav className="pub-links" aria-label="メインメニュー">
                            {PUBLIC_LINKS.map(({ to, label, icon: Icon, cta }) => (
                                <NavLink
                                    key={to}
                                    to={to}
                                    className={({ isActive }) =>
                                        `pub-link ${cta ? "pub-link--cta" : ""} ${isActive ? "is-active" : ""}`
                                    }
                                >
                                    <Icon />
                                    <span>{label}</span>
                                </NavLink>
                            ))}
                        </nav>
                        <motion.button
                            type="button"
                            className="btn btn--ghost btn--icon pub-burger"
                            onClick={() => setOpen((v) => !v)}
                            aria-label="メニューを開く"
                            aria-expanded={open}
                            whileTap={{ scale: 0.9 }}
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={open ? "x" : "menu"}
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.18 }}
                                    style={{ display: "grid" }}
                                >
                                    {open ? <LuX /> : <LuMenu />}
                                </motion.span>
                            </AnimatePresence>
                        </motion.button>

                        <AnimatePresence>
                            {open && (
                                <motion.nav
                                    className="pub-mobile"
                                    initial={{ opacity: 0, y: -12, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -12, scale: 0.96, transition: { duration: 0.15 } }}
                                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                                >
                                    <motion.div variants={stagger} initial="hidden" animate="show">
                                        {PUBLIC_LINKS.map(({ to, label, icon: Icon }) => (
                                            <motion.div key={to} variants={fadeUp}>
                                                <NavLink to={to} className={({ isActive }) => (isActive ? "is-active" : "")}>
                                                    <Icon />
                                                    {label}
                                                </NavLink>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                </motion.nav>
                            )}
                        </AnimatePresence>
                    </>
                )}
            </header>

            <main className="pub-main">{children}</main>
            <Footer />
        </div>
    );
};

export default PublicLayout;
