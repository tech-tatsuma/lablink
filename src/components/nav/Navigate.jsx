import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import { LayoutGroup, motion } from "motion/react";
import {
    LuHouse,
    LuPackage,
    LuPresentation,
    LuLogOut,
    LuWrench,
    LuChevronsLeft,
    LuLayoutDashboard,
    LuX,
} from "react-icons/lu";

// ダッシュボード内の画面一覧（ナビゲーションの並び順＝スライド方向）
export const VIEWS = {
    home: { label: "ホーム", icon: LuHouse },
    equipment: { label: "備品管理", icon: LuPackage },
    admin: { label: "管理者ページ", icon: LuWrench },
};
export const VIEW_ORDER = ["home", "equipment", "admin"];

// ログアウトのために利用される関数
const useLogout = () => {
    const navigate = useNavigate();
    return () => {
        localStorage.removeItem('T-lab_username');
        localStorage.removeItem('T-lab_userid');
        localStorage.removeItem('T-Lab_token')
        localStorage.removeItem('T-Lab_roomname')
        navigate('/login')
    };
};

const SideLink = ({ icon: Icon, label, active, onClick, to, danger }) => {
    const className = `side-link ${active ? "is-active" : ""} ${danger ? "side-link--danger" : ""}`;
    const inner = (
        <>
            {active && (
                <motion.span
                    layoutId="side-pill"
                    className="side-link__pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
            )}
            <span className="side-link__icon"><Icon /></span>
            <span className="side-link__label">{label}</span>
        </>
    );
    return (
        <motion.div whileTap={{ scale: 0.96 }}>
            {to ? (
                <Link className={className} to={to} title={label}>{inner}</Link>
            ) : (
                <button type="button" className={className} onClick={onClick} title={label}>{inner}</button>
            )}
        </motion.div>
    );
};

// サイドバー（PC では常時表示、スマホではドロワーとして表示）
const Navigate = ({ view, onChange, isAdmin, onToggleCollapse, onClose, group, className = "" }) => {
    const logout = useLogout();

    return (
        <LayoutGroup id={group}>
            <nav className={`sidebar ${className}`} aria-label="ダッシュボードメニュー">
                {onClose && (
                    <button type="button" className="drawer__close" onClick={onClose} aria-label="メニューを閉じる">
                        <LuX />
                    </button>
                )}

                {/* Sidebar - Brand */}
                <div className="sidebar__brand">
                    <div className="sidebar__logo">
                        <img src="/img/takemura-lab-logo_.png" alt="武村研究室のロゴ(logo of takemura lab)" />
                    </div>
                    <div className="sidebar__brand-text">LabLink</div>
                </div>

                <div className="sidebar__badge" title="Dashboard">
                    <LuLayoutDashboard />
                    <span>Dashboard</span>
                </div>

                <div className="sidebar__heading">Basic Menu</div>
                <SideLink icon={VIEWS.home.icon} label="ホーム" active={view === "home"} onClick={() => onChange("home")} />
                <SideLink icon={VIEWS.equipment.icon} label="備品管理" active={view === "equipment"} onClick={() => onChange("equipment")} />
                <SideLink icon={LuPresentation} label="研究室内ボード" to="/dashboard/inlab" />

                <div className="sidebar__heading">Account</div>
                <SideLink icon={LuLogOut} label="ログアウト" onClick={logout} danger />
                {isAdmin && (
                    <SideLink icon={VIEWS.admin.icon} label="管理者ページ" active={view === "admin"} onClick={() => onChange("admin")} />
                )}

                <div className="sidebar__spacer" />
                {onToggleCollapse && (
                    <button type="button" className="sidebar__collapse" onClick={onToggleCollapse} aria-label="サイドバーの開閉">
                        <LuChevronsLeft />
                    </button>
                )}
            </nav>
        </LayoutGroup>
    );
};

// スマホ用の下部タブバー
export const BottomNav = ({ view, onChange, isAdmin }) => {
    const items = [
        { key: "home", label: "ホーム", icon: VIEWS.home.icon },
        { key: "equipment", label: "備品管理", icon: VIEWS.equipment.icon },
        { key: "inlab", label: "ボード", icon: LuPresentation, to: "/dashboard/inlab" },
        ...(isAdmin ? [{ key: "admin", label: "管理者", icon: VIEWS.admin.icon }] : []),
    ];

    return (
        <LayoutGroup id="bottom-nav">
            <nav className="bottom-nav" aria-label="クイックメニュー">
                {items.map(({ key, label, icon: Icon, to }) => {
                    const active = view === key;
                    const content = (
                        <>
                            {active && (
                                <motion.span
                                    layoutId="bottom-pill"
                                    className="bottom-nav__pill"
                                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                />
                            )}
                            <motion.span
                                style={{ display: "grid", position: "relative", zIndex: 1 }}
                                animate={active ? { y: [0, -4, 0] } : { y: 0 }}
                                transition={{ duration: 0.35 }}
                            >
                                <Icon />
                            </motion.span>
                            <span>{label}</span>
                        </>
                    );
                    return to ? (
                        <Link key={key} to={to} className="bottom-nav__item">{content}</Link>
                    ) : (
                        <motion.button
                            key={key}
                            type="button"
                            className={`bottom-nav__item ${active ? "is-active" : ""}`}
                            onClick={() => onChange(key)}
                            whileTap={{ scale: 0.9 }}
                            aria-current={active ? "page" : undefined}
                        >
                            {content}
                        </motion.button>
                    );
                })}
            </nav>
        </LayoutGroup>
    );
};

export default Navigate;
