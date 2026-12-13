import React from "react";
import axios from 'axios';
import { useState, useEffect } from 'react';
import { motion } from "motion/react";
import { LuArrowLeft, LuCheck, LuTrash2 } from "react-icons/lu";
import { Button } from "../ui/Form";
import { stagger, fadeUp } from "../ui/motion";
import { yen } from "../ui/format";

// "2025-04-01T12:34:56.789" のような日時文字列を読みやすくする
const formatDate = (value) => (typeof value === "string" ? value.replace("T", " ").replace(/\.\d+.*$/, "") : value);

// 備品の詳細を表示するコンポーネント
const Equipmentdetailview = ({ baseurl, isdetailValue, setisdetailvalue, setdetailevalue, detailvalue }) => {
    // 備品の購入者のデータを格納する変数
    const [username, setusername] = useState('');
    const room_name = localStorage.getItem("T-Lab_roomname");

    // 備品の詳細ページを表示する関数
    const switchisdetailValue = () => {
        setisdetailvalue(false);
    };

    // 備品のデータを削除する関数
    const deletedata = async () => {
        try {
            await axios.delete(`${baseurl}/equipment/${detailvalue['id']}`);
            setisdetailvalue(false);
        } catch (error) {
            console.error(error);
        }
    };

    // 備品を使い切ったときの処理を行う関数
    const finishequipment = async () => {
        const postdata = {
            "name": detailvalue['name'],
            "price": detailvalue['price'],
            "buyer_id": detailvalue['buyer_id'],
            "room_name": room_name,
            "bought_date": detailvalue['bought_date']
        }
        try {
            await axios.post(`${baseurl}/equipment/history/`, postdata).then(res => {
                axios.delete(`${baseurl}/equipment/${detailvalue['id']}`).then(res => {
                    setisdetailvalue(false);
                })
            })
        } catch (error) {
            console.error(error);
        }
    }

    // 備品の購入者のデータを取得する関数
    useEffect(() => {
        async function getusername() {
            try {
                await axios.get(`${baseurl}/user/get_user/${detailvalue['buyer_id']}`).then(res => {
                    setusername(res.data.name);
                })
            } catch (error) {
                console.error(error);
            }
        };
        getusername();
    }, [])

    const rows = [
        ["name", detailvalue['name']],
        ["price", yen(detailvalue['price'])],
        ["buyer", username],
        ["bought_date", formatDate(detailvalue['bought_date'])],
    ];

    return (
        <motion.div className="jp" variants={stagger} initial="hidden" animate="show">
            <dl className="detail-list">
                {rows.map(([label, value]) => (
                    <motion.div key={label} className="detail-item" variants={fadeUp}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </motion.div>
                ))}
            </dl>
            <motion.div className="action-row" variants={fadeUp}>
                <Button variant="ghost" onClick={switchisdetailValue}>
                    <LuArrowLeft />
                    <span className="text">リストに戻る</span>
                </Button>
                <Button variant="success" onClick={finishequipment}>
                    <LuCheck />
                    <span className="text">備品使い切り</span>
                </Button>
                <Button variant="danger" onClick={deletedata}>
                    <LuTrash2 />
                    <span className="text">削除</span>
                </Button>
            </motion.div>
        </motion.div>
    );
};

export default Equipmentdetailview;
