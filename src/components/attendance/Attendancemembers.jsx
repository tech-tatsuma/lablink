import React from "react";
import axios from "axios";
import Attendancememberroot from "./Attendancememberroot";
import {useState, useEffect} from "react";
import { motion } from "motion/react";
import { stagger } from "../ui/motion";

const Attendancemembers = ({baseurl, roomname}) => {
    const [allmembersValues, setallmembersValues] = useState([]);

    useEffect(() => {
        async function fetchAllMembers() {
            const res = await axios.get(`${baseurl}/user/room_members_from_roomname/${roomname}`);
            if (res.data && Array.isArray(res.data)) {
                res.data.sort((a, b) => b.user_id_inroom - a.user_id_inroom);
                setallmembersValues(res.data)
            }
        };
        fetchAllMembers();
    }, [baseurl, roomname]);

    return (
    <motion.div
        className="member-grid member-grid--3"
        variants={stagger}
        initial="hidden"
        animate={allmembersValues.length ? "show" : "hidden"}
    >
        {allmembersValues.map((member, index) =>
            <Attendancememberroot key={member.id ?? index} details={member} />
        )}
    </motion.div>
    );
}

export default Attendancemembers;
