import React from "react";
import Equipmentviewswitch from "./Equipmentviewswitch";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { LuHandCoins, LuWallet, LuPackage, LuList, LuPlus } from "react-icons/lu";
import StatCard from "./StatCard";
import { Segment } from "../ui/Form";
import { stagger, fadeUp } from "../ui/motion";
import axios from 'axios';
import Totalcost from "./Totalcost";
import Remainingmoney from "./Remainingmoney";

// 研究室備品を表示するページのビュー
const Equipmentview = ({ user_id, baseurl, monthpay }) => {
    const [switchview, setswitchview] = useState(true);
    const [recieveallmoney, setRecieveallmoney] = useState(0);
    const [totalcost, setTotalcost] = useState(null);
    const [remaining, setremaining] = useState(0);
    const [usercurrentpay, setUsercurrentpay] = useState(0); // userの現在の支払い金額
    const roomname = localStorage.getItem("T-Lab_roomname");
    const userid = localStorage.getItem("T-lab_userid");

    useEffect(() => {
        // room内のユーザーの情報を全て取得
        const getCurrentUserData = async () => {
            try {
                const response = await axios.get(`${baseurl}/user/room_members_from_roomname/${roomname}`);
                const users = response.data;
                let tempRecieveallmoney = recieveallmoney;
                for (const user of users) {
                    // 会計受け取り金額を計算
                    tempRecieveallmoney += user.current_pay;
                    if (user.id === Number(userid)){ //もし自分のデータだった場合
                        // 現在の支払い金額を取得
                        setUsercurrentpay(user.current_pay);
                    }
                }
                setRecieveallmoney(tempRecieveallmoney);
            } catch (error) {
                console.error("Error fetching room members:", error);
            }
        };
        if (roomname) {
            getCurrentUserData();
        }
        }, []);

    useEffect(() => {
        const calctotal = async () => {
            try {
                const equipments = await axios.get(`${baseurl}/equipment/get_allequipment/${roomname}`);
                const equipmenthistories = await axios.get(`${baseurl}/equipment/history/get_allequipment/${roomname}`);

                // equipmentの金額を取得
                const equipmentPrices = equipments.data.map(item => item.price);
                // equipmenthistoryの金額を取得
                const equipmentHistoryPrices = equipmenthistories.data.map(item => item.price);
                
                // 合計金額を計算
                const totalCost = [...equipmentPrices, ...equipmentHistoryPrices].reduce((a, b) => a + b, 0);
                setTotalcost(totalCost);
            } catch (error) {
                console.error("Error fetching data: ", error);
            }
        }
        calctotal();
    }, []);

    const remainingcalc = () => {
        setremaining(recieveallmoney - totalcost);
    }
    useEffect(() => {
        remainingcalc();
    }, [totalcost, recieveallmoney]);


    return (
        <motion.div className="view" variants={stagger} initial="hidden" animate="show">
            {/* Page Heading */}
            <motion.div variants={fadeUp} className="page-head">
                <h1 className="page-title">LABLINK</h1>
            </motion.div>

            {/* 会計情報 */}
            <motion.div className="grid grid--stats" variants={stagger} style={{ marginBottom: "clamp(0.9rem, 2vw, 1.4rem)" }}>
                <Totalcost baseurl={baseurl} setTotalcost={setTotalcost} totalcost={totalcost} />
                <StatCard label="会計受け取り金額" value={recieveallmoney} icon={LuHandCoins} tone="info" />
                <StatCard label="支払い済み" value={usercurrentpay} icon={LuWallet} tone="primary" />
                <Remainingmoney remaining={remaining} />
            </motion.div>

            {/* 備品リスト */}
            <motion.div variants={fadeUp} className="card">
                <div className="card__header">
                    <h6 className="card__title">
                        <span className="card__title-icon"><LuPackage /></span>
                        研究室内備品リスト
                    </h6>
                    <Segment
                        id="equipment-view"
                        value={switchview}
                        onChange={setswitchview}
                        options={[
                            { value: true, label: "リスト", icon: LuList },
                            { value: false, label: "追加", icon: LuPlus },
                        ]}
                    />
                </div>
                <div className="card__body">
                    <Equipmentviewswitch switchview={switchview} user_id={user_id} baseurl={baseurl} setswitchview={setswitchview} />
                </div>
            </motion.div>
        </motion.div>
    );
}

export default Equipmentview;
