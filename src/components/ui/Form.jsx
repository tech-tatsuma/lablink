import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LuEye, LuEyeOff, LuCircleCheck, LuTriangleAlert, LuInfo } from "react-icons/lu";
import { fadeUp } from "./motion";

// ラベル付きの入力欄（親の stagger に合わせて順番に表示される）
export const Field = ({ label, htmlFor, children, className = "" }) => (
    <motion.div variants={fadeUp} className={`field ${className}`}>
        {label && <label htmlFor={htmlFor} className="label">{label}</label>}
        {children}
    </motion.div>
);

// アイコン・パスワード表示切り替え付きの入力欄
export const Input = ({ icon: Icon, type = "text", className = "", ...props }) => {
    const [visible, setVisible] = useState(false);
    const isPassword = type === "password";
    return (
        <div className="input-wrap">
            {Icon && <Icon className="input-wrap__icon" aria-hidden="true" />}
            <input
                type={isPassword && visible ? "text" : type}
                className={`input ${isPassword ? "input--with-action" : ""} ${className}`}
                {...props}
            />
            {isPassword && (
                <button
                    type="button"
                    className="input-action"
                    onClick={() => setVisible((v) => !v)}
                    aria-label={visible ? "パスワードを隠す" : "パスワードを表示"}
                    tabIndex={-1}
                >
                    {visible ? <LuEyeOff /> : <LuEye />}
                </button>
            )}
        </div>
    );
};

const ALERT_ICONS = { error: LuTriangleAlert, success: LuCircleCheck, info: LuInfo };

// 表示・非表示がアニメーションするメッセージ
export const Alert = ({ type = "info", children, className = "" }) => {
    const Icon = ALERT_ICONS[type] || LuInfo;
    return (
        <AnimatePresence initial={false}>
            {children ? (
                <motion.div
                    key={String(children)}
                    initial={{ opacity: 0, height: 0, y: -8 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -8 }}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    style={{ overflow: "hidden" }}
                >
                    <motion.div
                        className={`alert alert--${type} ${className}`}
                        initial={{ x: 0 }}
                        animate={type === "error" ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
                        transition={{ duration: 0.45 }}
                    >
                        <Icon />
                        <span>{children}</span>
                    </motion.div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
};

// 押した時に弾むボタン
export const Button = ({ variant = "primary", className = "", loading = false, children, disabled, ...props }) => (
    <motion.button
        whileHover={disabled || loading ? undefined : { y: -2 }}
        whileTap={disabled || loading ? undefined : { scale: 0.96 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
        className={`btn btn--${variant} ${className}`}
        disabled={disabled || loading}
        {...props}
    >
        {loading ? <span className="spinner" aria-hidden="true" /> : null}
        {children}
    </motion.button>
);

// 2択の切り替えスイッチ（選択中のつまみがスライドする）
export const Segment = ({ options, value, onChange, id }) => (
    <div className="segment" role="tablist">
        {options.map((opt) => {
            const active = opt.value === value;
            const Icon = opt.icon;
            return (
                <button
                    key={String(opt.value)}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`segment__btn ${active ? "is-active" : ""}`}
                    onClick={() => !active && onChange(opt.value)}
                >
                    {active && (
                        <motion.span
                            layoutId={`segment-${id}`}
                            className="segment__thumb"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                    )}
                    {Icon && <Icon />}
                    {opt.label}
                </button>
            );
        })}
    </div>
);

// ON/OFF トグル
export const Toggle = ({ id, checked, onChange, label, danger = false }) => (
    <label className={`toggle ${danger ? "toggle--danger" : ""}`} htmlFor={id}>
        <input id={id} type="checkbox" checked={checked} onChange={onChange} />
        <span className="toggle__track">
            <motion.span
                className="toggle__thumb"
                animate={{ x: checked ? 20 : 0 }}
                transition={{ type: "spring", stiffness: 600, damping: 32 }}
            />
        </span>
        <span>{label}</span>
    </label>
);
