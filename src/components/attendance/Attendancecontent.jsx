import React from "react";
import { LuUsers } from "react-icons/lu";
import Attendanceview from "./Attendanceview";
import BoardLayout from "../ui/BoardLayout";

const Attendancecontent = ({ baseurl, roomname}) => {
    return (
        <BoardLayout label="在室状況" icon={LuUsers}>
            {/* ページのコンテンツ部分 */}
            <Attendanceview baseurl={baseurl} roomname={roomname} />
        </BoardLayout>
    )
}

export default Attendancecontent;
