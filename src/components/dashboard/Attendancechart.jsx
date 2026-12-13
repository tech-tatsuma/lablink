import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import { AnimatePresence, motion } from "motion/react";
import { slideVariants } from "../ui/motion";

ChartJS.register(
    CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, Filler
);

// グラデーションを作るヘルパー（チャート描画領域に合わせて生成）
const verticalGradient = (context, stops) => {
    const { chart } = context;
    const { ctx, chartArea } = chart;
    if (!chartArea) return stops[0][1];
    const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
    stops.forEach(([offset, color]) => gradient.addColorStop(offset, color));
    return gradient;
};

const FONT_FAMILY = '"Plus Jakarta Sans", "M PLUS Rounded 1c", system-ui, sans-serif';

const Attendancechart = ({ backendurl, switchview, setSwitchview, refreshKey = 0 }) => {
    const [weeklydata, setWeeklyData] = useState([]);
    const [historyData, setHistoryData] = useState([]);
    const roomname = localStorage.getItem("T-Lab_roomname");
    const username = localStorage.getItem("T-lab_username");

    // 日本時間 (JST) の日付を取得する関数
    const getCurrentJSTDate = () => {
        const now = new Date();
        return new Date(now.toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" }));
    };

    // JST 日付を受け取り、その週の月曜日を返す
    const getMondayOfCurrentWeek = (date) => {
        const dayOfWeek = date.getDay();
        const diff = (dayOfWeek === 0) ? -6 : (dayOfWeek === 1) ? 0 : 1 - dayOfWeek;
        const monday = new Date(date);
        monday.setDate(date.getDate() + diff);
        monday.setHours(0, 0, 0, 0);
        return monday;
    };

    const formatDateToYYYYMMDD = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    useEffect(() => {
        const fetchAttendanceData = async () => {
            try {
                // 部屋内の全てのユーザーのデータを取得
                const res = await axios.get(`${backendurl}/user/room_members_from_roomname/${roomname}`);
                const roomMembers = res.data;  // 例: [{id: 1, name: 'test1', ...}, {id: 2, name: 'test2', ...}]

                // 出勤情報を取得
                const response = await axios.post(`${backendurl}/attendance/get_room_attendance`, {
                    roomname: roomname
                });
                const allAttendance = response.data.attendance;

                const today = getCurrentJSTDate();
                const weekStart = getMondayOfCurrentWeek(today);
                const weekStartStr = formatDateToYYYYMMDD(weekStart);

                // roomMembers を元に、今週の出勤情報を作成
                const filteredData = roomMembers.map(user => {
                    // ユーザー名で出勤情報を取得、なければ空の配列
                    const records = allAttendance[user.name] || [];
                    const currentWeekRecord = records.find(record => record.week_start === weekStartStr);
                    return {
                        user_id: user.name,  // ユーザーの名前をキーにする
                        total_time: currentWeekRecord ? currentWeekRecord.total_time : 0
                    };
                });

                setWeeklyData(filteredData);

                // 現在のユーザーの過去の履歴データを取得
                if (allAttendance[username]) {
                    const userHistory = allAttendance[username]
                        .map(record => ({
                            week_start: record.week_start,
                            total_time: record.total_time
                        }))
                        .sort((a, b) => new Date(a.week_start) - new Date(b.week_start));

                    setHistoryData(userHistory);
                }

            } catch (error) {
                console.error("Error fetching attendance data:", error);
            }
        };

        fetchAttendanceData();
    }, [backendurl, switchview, roomname, username, refreshKey]);
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    const weeklyChartData = useMemo(() => ({
        labels: weeklydata.map(item => item.user_id),
        datasets: [
            {
                label: "週間滞在時間",
                data: weeklydata.map(item => item.total_time),
                backgroundColor: (context) => verticalGradient(context, [
                    [0, "rgba(109, 93, 252, 0.85)"],
                    [0.6, "rgba(168, 85, 247, 0.9)"],
                    [1, "rgba(236, 72, 153, 0.95)"],
                ]),
                hoverBackgroundColor: "rgba(236, 72, 153, 1)",
                borderRadius: 10,
                borderSkipped: false,
                maxBarThickness: 44
            }
        ]
    }), [weeklydata]);

    const historyChartData = useMemo(() => ({
        labels: historyData.map(item => item.week_start),
        datasets: [
            {
                label: "在室時間推移",
                data: historyData.map(item => item.total_time),
                borderColor: "#6d5dfc",
                borderWidth: 3,
                backgroundColor: (context) => verticalGradient(context, [
                    [0, "rgba(109, 93, 252, 0)"],
                    [1, "rgba(168, 85, 247, 0.28)"],
                ]),
                tension: 0.4,
                cubicInterpolationMode: "monotone",
                fill: true,
                pointBackgroundColor: "#fff",
                pointBorderColor: "#a855f7",
                pointBorderWidth: 2,
                pointRadius: isMobile ? 3 : 4,
                pointHoverRadius: isMobile ? 5 : 7
            }
        ]
    }), [historyData, isMobile]);

    const commonOptions = useMemo(() => ({
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 900,
            easing: "easeOutQuart"
        },
        interaction: {
            mode: "index",
            intersect: false
        },
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                enabled: true,
                backgroundColor: "rgba(20, 20, 43, 0.92)",
                padding: 12,
                cornerRadius: 12,
                titleFont: { family: FONT_FAMILY, weight: "700" },
                bodyFont: { family: FONT_FAMILY },
                displayColors: false
            }
        },
        layout: {
            padding: {
                top: 8,
                right: 8,
                bottom: 8,
                left: 8
            }
        },
        scales: {
            x: {
                ticks: {
                    autoSkip: true,
                    maxRotation: isMobile ? 90 : 45,
                    minRotation: isMobile ? 45 : 0,
                    color: "#8a8ca8",
                    font: {
                        family: FONT_FAMILY,
                        size: isMobile ? 10 : 12,
                        weight: "600"
                    }
                },
                grid: {
                    display: false
                },
                border: {
                    display: false
                }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    color: "#8a8ca8",
                    font: {
                        family: FONT_FAMILY,
                        size: isMobile ? 10 : 12
                    }
                },
                grid: {
                    color: "rgba(138, 140, 168, 0.15)"
                },
                border: {
                    display: false
                },
                title: {
                    display: true,
                    text: "Seconds",
                    color: "#8a8ca8",
                    font: {
                        family: FONT_FAMILY,
                        size: isMobile ? 10 : 12,
                        weight: "700"
                    }
                }
            }
        }
    }), [isMobile]);
    // 週間グラフ（左）⇄ 推移グラフ（右）をスライドで切り替える
    const direction = switchview ? -1 : 1;

    return (
        <div className="chart-stage">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.div
                    key={switchview ? "weekly" : "history"}
                    className="attendance-chart-panel"
                    custom={direction}
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                >
                    {switchview ? (
                        <>
                            <h4 className="chart-panel__title">週間滞在時間</h4>
                            <div className="chart-wrap">
                                <Bar data={weeklyChartData} options={commonOptions} />
                            </div>
                        </>
                    ) : (
                        <>
                            <h4 className="chart-panel__title">{username} の在室時間推移</h4>
                            <div className="chart-wrap">
                                <Line data={historyChartData} options={commonOptions} />
                            </div>
                        </>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default Attendancechart;
