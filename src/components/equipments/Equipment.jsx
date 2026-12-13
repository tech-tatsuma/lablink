import React from "react";
import { motion } from "motion/react";
import { LuPackage, LuChevronRight } from "react-icons/lu";
import { fadeUp } from "../ui/motion";
import { yen } from "../ui/format";

// 設備管理画面の中の設備一つ一つの表示を行うコンポーネント
const Equipment = ({ details, setisdetailvalue, setdetailevalue }) => {
    // 設備の詳細を表示する関数
    const switchisdetailvalue = () => {
        let detail = { 'id': details.id, 'name': details.name, 'price': details.price, 'buyer_id': details.buyer_id, 'bought_date': details.bought_date };
        setdetailevalue(detail);
        setisdetailvalue(true);
    };

    return (
        <motion.button
            type="button"
            variants={fadeUp}
            className="list-row"
            onClick={switchisdetailvalue}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
        >
            <span className="list-row__name">
                <span className="list-row__icon"><LuPackage /></span>
                <span>{details.name}</span>
            </span>
            <span className="list-row__price">{yen(details.price)}</span>
            <LuChevronRight className="list-row__chev" />
        </motion.button>
    );
};

export default Equipment;
