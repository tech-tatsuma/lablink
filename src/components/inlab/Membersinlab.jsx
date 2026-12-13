import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Memberrootinlab from "./Memberrootinlab";
import { stagger } from "../ui/motion";

const Membersinlab = ({ baseurl, user_id }) => {
    // 全てのユーザー情報を取得し、リスト化する
    const [allmembersValues, setallmembersValues] = useState([]);
    const [counter, setCounter] = useState(true);
    const roomname = localStorage.getItem('T-Lab_roomname') || "";

    useEffect(() => {
        async function fetchAllMembers() {
            const res = await axios.get(`${baseurl}/user/room_members_from_roomname/${roomname}`);
            if (res.data && Array.isArray(res.data)) {
                res.data.sort((a, b) => {
                    // IDで降順ソート
                    if (b.user_id_inroom !== a.user_id_inroom) {
                      return b.user_id_inroom - a.user_id_inroom;
                    }
                    // IDが同じなら名前のアルファベット順（昇順）
                    return a.name.localeCompare(b.name);
                  });
                setallmembersValues(res.data)
            }
        };
        fetchAllMembers();
    }, [counter]);

    // 1分ごとに在室状況を再取得する
    useEffect(() => {
        const intervalId = setInterval(() => {
            setCounter((prev) => !prev);
        }, 60000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <motion.div
            className="member-grid member-grid--board"
            variants={stagger}
            initial="hidden"
            animate={allmembersValues.length ? "show" : "hidden"}
        >
            {allmembersValues.map((member, index) =>
                <Memberrootinlab key={member.id ?? index} details={member} baseurl={baseurl} user_id={user_id} counter={counter} setCounter={setCounter} />
            )}
        </motion.div>
    );

}

export default Membersinlab;
