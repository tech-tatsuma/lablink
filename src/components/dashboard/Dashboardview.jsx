// ホーム画面の内容の定義
import React, { useState } from "react";
import axios from "axios";
import { AnimatePresence, motion } from "motion/react";
import { LuPower, LuClock, LuChartColumn, LuChartLine } from "react-icons/lu";
import Members from './Members.jsx';
import Attendancechart from "./Attendancechart.jsx";
import { Segment } from "../ui/Form";
import { stagger, fadeUp } from "../ui/motion";
import { toast } from "../ui/toast";

const Dashboardview = ({ user_id, baseurl }) => {
    // 掲示板内の表示を切り替えるスイッチの状態を管理する変数
    const [switchview, setswitchview] = useState(true);
    // 在室状況を切り替えた後に一覧・グラフを再取得するためのキー
    const [refreshKey, setRefreshKey] = useState(0);
    const [switching, setSwitching] = useState(false);
    const [ripple, setRipple] = useState(0);

    // 研究室の在室状況を切り替える関数
    const switchatoffice = async () => {
        if (switching) return;
        setRipple((r) => r + 1);
        setSwitching(true);
        const userid = localStorage.getItem('T-lab_userid') || "";
        try {
            const response = await axios.post(`${baseurl}/user/atoffice_switch`, {
                user_id: userid
            });
            console.log(response.data);
            setRefreshKey((k) => k + 1);
        } catch (error) {
            console.error(error);
            toast("status switch に失敗しました", "error");
        }
        setSwitching(false);
    };

    return (
        <motion.div className="view" variants={stagger} initial="hidden" animate="show">
            {/* ページのヘッダー */}
            <motion.div variants={fadeUp} className="page-head">
                <h1 className="page-title">LABLINK</h1>

                {/* 在室を切り替えるスイッチ */}
                <motion.button
                    type="button"
                    className="status-btn"
                    onClick={switchatoffice}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.94 }}
                    disabled={switching}
                >
                    <AnimatePresence>
                        <motion.span
                            key={ripple}
                            className="status-btn__ripple"
                            initial={{ scale: 0, opacity: ripple ? 1 : 0 }}
                            animate={{ scale: 2.5, opacity: 0 }}
                            transition={{ duration: 0.7 }}
                        />
                    </AnimatePresence>
                    <motion.span
                        className="status-btn__icon"
                        animate={switching ? { rotate: 360 } : { rotate: 0 }}
                        transition={switching ? { duration: 0.8, repeat: Infinity, ease: "linear" } : { duration: 0.3 }}
                    >
                        <LuPower />
                    </motion.span>
                    <span className="text">status switch</span>
                </motion.button>
            </motion.div>

            <div className="grid grid--2" style={{ alignItems: "start" }}>
                {/* 研究室内のメンバーのリスト表示部分 */}
                <motion.div variants={fadeUp}>
                    <Members baseurl={baseurl} refreshKey={refreshKey} />
                </motion.div>

                {/* 掲示板の表示部分 */}
                <motion.div variants={fadeUp} className="card">
                    <div className="card__header">
                        <h6 className="card__title">
                            <span className="card__title-icon"><LuClock /></span>
                            在室時間
                        </h6>
                        <Segment
                            id="attendance-chart"
                            value={switchview}
                            onChange={setswitchview}
                            options={[
                                { value: true, label: "週間滞在時間", icon: LuChartColumn },
                                { value: false, label: "在室時間推移", icon: LuChartLine },
                            ]}
                        />
                    </div>
                    <div className="card__body">
                        <Attendancechart backendurl={baseurl} switchview={switchview} setSwitchview={setswitchview} refreshKey={refreshKey} />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Dashboardview;
