// 画面遷移・要素アニメーションの共通プリセット
export const easeOut = [0.22, 1, 0.36, 1];

export const spring = { type: "spring", stiffness: 380, damping: 32 };
export const softSpring = { type: "spring", stiffness: 260, damping: 30 };

// ルート（ページ）単位の遷移: 進む方向に応じて左右にスライド
export const pageVariants = {
    initial: (dir) => ({
        x: dir >= 0 ? "55%" : "-55%",
        opacity: 0,
        scale: 0.96,
        rotateY: dir >= 0 ? -8 : 8,
    }),
    animate: {
        x: 0,
        opacity: 1,
        scale: 1,
        rotateY: 0,
        transition: {
            x: { type: "spring", stiffness: 220, damping: 30 },
            rotateY: { type: "spring", stiffness: 220, damping: 30 },
            opacity: { duration: 0.35, ease: easeOut },
            scale: { duration: 0.5, ease: easeOut },
        },
    },
    exit: (dir) => ({
        x: dir >= 0 ? "-30%" : "30%",
        opacity: 0,
        scale: 0.92,
        rotateY: dir >= 0 ? 6 : -6,
        transition: { duration: 0.4, ease: easeOut },
    }),
};

// ダッシュボード内の画面切り替え
export const viewVariants = {
    initial: (dir) => ({ x: dir >= 0 ? 80 : -80, opacity: 0, filter: "blur(6px)" }),
    animate: {
        x: 0,
        opacity: 1,
        filter: "blur(0px)",
        transition: { type: "spring", stiffness: 260, damping: 28 },
    },
    exit: (dir) => ({
        x: dir >= 0 ? -60 : 60,
        opacity: 0,
        filter: "blur(6px)",
        transition: { duration: 0.22, ease: easeOut },
    }),
};

// カード内の小さなスライド（リスト⇄詳細⇄フォーム、グラフ切り替え）
export const slideVariants = {
    initial: (dir) => ({ x: dir >= 0 ? "45%" : "-45%", opacity: 0 }),
    animate: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 32 } },
    exit: (dir) => ({ x: dir >= 0 ? "-45%" : "45%", opacity: 0, transition: { duration: 0.2, ease: easeOut } }),
};

export const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

export const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 26 } },
};

export const popIn = {
    hidden: { opacity: 0, scale: 0.85, y: 12 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 340, damping: 24 } },
};
