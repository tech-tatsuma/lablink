import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "motion/react";
import Equipment from "./Equipment";
import { stagger } from "../ui/motion";

const Equipmentlistcontent = ({ user_id, baseurl, setisdetailvalue, setdetailevalue }) => {
    const [equipmentsValues, setequipmentValues] = useState([]);

    let fetchequipment = `/equipment`;

    useEffect(() => {
        async function fetchequipmentdata() {
            const res = await axios.get(baseurl + fetchequipment);
            if (res.data && Array.isArray(res.data)) {
                setequipmentValues(res.data);
            }
        };
        fetchequipmentdata();
    }, []);

    return (
        <div className="jp">
            <div className="list-head">
                <span>備品名</span>
                <span>コスト</span>
                <span />
            </div>
            <motion.div
                className="list-scroll"
                variants={stagger}
                initial="hidden"
                animate={equipmentsValues.length ? "show" : "hidden"}
            >
                {equipmentsValues.map((equipment, index) =>
                    <Equipment key={equipment.id ?? index} details={equipment} setisdetailvalue={setisdetailvalue} setdetailevalue={setdetailevalue} />
                )}
            </motion.div>
        </div>
    );
};

export default Equipmentlistcontent;
