import React from "react";
import { motion } from "motion/react";
import Attendancemembers from "./Attendancemembers";
import { fadeUp } from "../ui/motion";

const Attendanceview = ({baseurl, roomname}) => {
    return (
        <>
            {/* Page Heading */}
            <motion.div className="page-head" variants={fadeUp} initial="hidden" animate="show">
                <h1 className="page-title">LABLINK</h1>
            </motion.div>

            {/* Content Row */}
            <Attendancemembers baseurl={baseurl} roomname={roomname} />
        </>
    )
}

export default Attendanceview;
