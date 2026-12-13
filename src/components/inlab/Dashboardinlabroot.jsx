import React from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { LuPresentation } from "react-icons/lu";
import Dashboardinlabcontent from "./Dashboardinlabcontent";
import BoardLayout from "../ui/BoardLayout";

const Dashboardinlabroot = ({baseurl}) => {
    const navigate = useNavigate();

    const user_id = localStorage.getItem('T-lab_userid') || "";

    // ユーザー認証
    useEffect(() => {
        async function verify() {
            const user_name = localStorage.getItem('T-lab_username') || "";
            const user_id = localStorage.getItem('T-lab_userid') || "";
            const user_token = localStorage.getItem('T-Lab_token') || "";
            const roomname = localStorage.getItem('T-Lab_roomname') || "";

            // ログイン情報がない場合は即ログアウト
            if (!user_name || !user_id || !user_token || !roomname) {
                navigate('/login');
                return;
            }

            try {
                const response = await axios.post(`${baseurl}/user/auth`, {
                    roomname: roomname,
                    username: user_name,
                    password: user_token
                });

                // 認証失敗
                if (typeof response.data !== "object") {
                    localStorage.removeItem('T-lab_username');
                    localStorage.removeItem('T-lab_userid');
                    localStorage.removeItem('T-Lab_token');
                    localStorage.removeItem('T-Lab_roomname');
                    navigate('/login');
                }
            } catch (error) {
                console.error(error);
                localStorage.removeItem('T-lab_username');
                localStorage.removeItem('T-lab_userid');
                localStorage.removeItem('T-Lab_token');
                localStorage.removeItem('T-Lab_roomname');
                navigate('/login');
        }
    }
        verify();
    }, [])

    return (
        <BoardLayout label="Dashboard in Lab" icon={LuPresentation} backTo="/dashboard">
            {/* ページのコンテンツ部分 */}
            <Dashboardinlabcontent user_id={user_id} baseurl={baseurl} />
        </BoardLayout>
    )

}

export default Dashboardinlabroot;
