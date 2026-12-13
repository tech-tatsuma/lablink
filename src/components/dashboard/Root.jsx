import React from 'react';
import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LuMenu } from 'react-icons/lu';
import Navigate, { BottomNav, VIEWS, VIEW_ORDER } from './../nav/Navigate'; // ナビゲーションのコンポーネントをインポート
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Content from './Content';
import Footer from '../ui/Footer';
import { viewVariants } from '../ui/motion';

const COLLAPSE_KEY = 'lablink_sidebar_collapsed';

// ダッシュボードのルートコンポーネント
const Root = ({ baseurl }) => {
    // ルーティング用のフック
    const navigate = useNavigate();
    const user_id = localStorage.getItem('T-lab_userid') || "";

    // 各種状態の定義
    const [view, setView] = useState('home'); // home / equipment / admin
    const [direction, setDirection] = useState(1);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(() => localStorage.getItem(COLLAPSE_KEY) === '1');
    const [loginuser, setloginuser] = useState("");
    const [isAdmin, setisAdmin] = useState(false);
    const mainRef = useRef(null);

    // 月額料金の設定
    let monthpay = 500;

    // 画面の切り替え（ナビゲーションの並び順に応じてスライド方向を決める）
    const changeView = (next) => {
        setDrawerOpen(false);
        if (next === view) return;
        setDirection(VIEW_ORDER.indexOf(next) > VIEW_ORDER.indexOf(view) ? 1 : -1);
        setView(next);
        if (mainRef.current) mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const toggleCollapse = () => {
        setCollapsed((prev) => {
            localStorage.setItem(COLLAPSE_KEY, prev ? '0' : '1');
            return !prev;
        });
    };

    // Esc キーでドロワーを閉じる
    useEffect(() => {
        if (!drawerOpen) return undefined;
        const onKey = (e) => { if (e.key === 'Escape') setDrawerOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [drawerOpen]);

    // ユーザーの認証の確認
    useEffect(() => {
        async function verify() {
            const user_name = localStorage.getItem('T-lab_username') || "";
            const user_id = localStorage.getItem('T-lab_userid') || "";
            const user_token = localStorage.getItem('T-Lab_token') || "";
            const roomname = localStorage.getItem('T-Lab_roomname') || "";
    
            // ログイン情報がない場合は即ログアウト
            if (!user_name || !user_id || !user_token || !roomname) {
                navigate('/login');
                return;
            }
    
            try {
                const response = await axios.post(`${baseurl}/user/auth`, {
                    roomname: roomname,
                    username: user_name,
                    password: user_token
                });
    
                // 認証失敗
                if (typeof response.data !== "object") {
                    localStorage.removeItem('T-lab_username');
                    localStorage.removeItem('T-lab_userid');
                    localStorage.removeItem('T-Lab_token');
                    localStorage.removeItem('T-Lab_roomname');
                    navigate('/login');
                } else {
                    setloginuser(response.data.name);
                    setisAdmin(response.data.is_admin);
                }
            } catch (error) {
                console.error(error);
                localStorage.removeItem('T-lab_username');
                localStorage.removeItem('T-lab_userid');
                localStorage.removeItem('T-Lab_token');
                localStorage.removeItem('T-Lab_roomname');
                navigate('/login');
            }
        }
        verify();
    }, [baseurl, navigate]);

    const ViewIcon = VIEWS[view].icon;

    return (
        <div className={`shell ${collapsed ? 'shell--collapsed' : ''}`}>
            {/* PC 用サイドバー */}
            <Navigate
                group="desktop"
                className="sidebar--desktop"
                view={view}
                onChange={changeView}
                isAdmin={isAdmin}
                onToggleCollapse={toggleCollapse}
            />

            {/* スマホ用ドロワー */}
            <AnimatePresence>
                {drawerOpen && (
                    <>
                        <motion.div
                            className="backdrop"
                            onClick={() => setDrawerOpen(false)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                        <motion.aside
                            className="drawer"
                            initial={{ x: '-105%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-105%' }}
                            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={{ left: 0.6, right: 0 }}
                            onDragEnd={(e, info) => { if (info.offset.x < -80 || info.velocity.x < -400) setDrawerOpen(false); }}
                        >
                            <Navigate
                                group="drawer"
                                view={view}
                                onChange={changeView}
                                isAdmin={isAdmin}
                                onClose={() => setDrawerOpen(false)}
                            />
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            <div className="shell-body">
                {/* Topbar */}
                <header className="topbar">
                    <motion.button
                        type="button"
                        className="btn btn--ghost btn--icon topbar__menu"
                        onClick={() => setDrawerOpen(true)}
                        aria-label="メニューを開く"
                        whileTap={{ scale: 0.9 }}
                    >
                        <LuMenu />
                    </motion.button>
                    <div className="topbar__title">
                        <AnimatePresence mode="wait" initial={false} custom={direction}>
                            <motion.span
                                key={view}
                                className="topbar__title-inner"
                                initial={{ y: 18 * direction, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -18 * direction, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                            >
                                <ViewIcon />
                                {VIEWS[view].label}
                            </motion.span>
                        </AnimatePresence>
                    </div>
                    {/* Nav Item - User Information */}
                    <div className="topbar__user">
                        <span className="topbar__name">{loginuser}</span>
                        <motion.span
                            className="avatar"
                            key={loginuser}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                        >
                            {loginuser ? loginuser.trim().charAt(0) : ''}
                        </motion.span>
                    </div>
                </header>

                <main className="shell-main" ref={mainRef}>
                    <AnimatePresence mode="wait" custom={direction} initial={false}>
                        <motion.div
                            key={view}
                            custom={direction}
                            variants={viewVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                        >
                            <Content
                                isHome={view === 'home'}
                                isAdminView={view === 'admin'}
                                user_id={user_id}
                                baseurl={baseurl}
                                monthpay={monthpay}
                            />
                        </motion.div>
                    </AnimatePresence>
                    {/* ページのフッター部分 */}
                    <Footer />
                </main>
            </div>

            <BottomNav view={view} onChange={changeView} isAdmin={isAdmin} />
        </div>
    );
};

export default Root;
