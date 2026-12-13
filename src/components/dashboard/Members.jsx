import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "motion/react";
import Memberroot from './Memberroot';
import { stagger } from "../ui/motion";

const Members = ({ baseurl, refreshKey = 0 }) => {
    // room name情報を取得
    const roomname = localStorage.getItem('T-Lab_roomname') || "";

    // ユーザー情報を格納
    const [allmembersValues, setallmembersValues] = useState([]);

    useEffect(() => {
        async function fetchAllMembers() {
            try {
                const response = await axios.get(`${baseurl}/user/room_members_from_roomname/${roomname}`);
                if (response.data && Array.isArray(response.data)) {
                    response.data.sort((a, b) => b.user_id_inroom - a.user_id_inroom);
                    setallmembersValues(response.data);
                }
        } catch (error) {
            console.error(error);
        }
        };
        fetchAllMembers();
    }, [baseurl, roomname, refreshKey]);

    return (
        <motion.div
            className="member-grid member-grid--2"
            variants={stagger}
            initial="hidden"
            animate={allmembersValues.length ? "show" : "hidden"}
        >
            {allmembersValues.map((member, index) =>
                <Memberroot key={member.id ?? index} details={member} />
            )}
        </motion.div>
    );
};

export default Members;
