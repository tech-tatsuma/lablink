import React from "react";
import { motion } from "motion/react";
import Membersinlab from "./Membersinlab";
import { fadeUp } from "../ui/motion";

const Dashboardinlabcontent = ({ user_id, baseurl }) => {
    return (
        <>
            {/* Page Heading */}
            <motion.div className="page-head" variants={fadeUp} initial="hidden" animate="show">
                <h1 className="page-title">LABLINK</h1>
            </motion.div>

            {/* Content Row */}
            <Membersinlab baseurl={baseurl} user_id={user_id} />
        </>
    );
}

export default Dashboardinlabcontent;
