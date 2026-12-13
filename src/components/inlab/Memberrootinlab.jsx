import React from "react";
import axios from "axios";
import MemberCard from "../ui/MemberCard";

const Memberrootinlab = ({ details, baseurl, user_id, counter, setCounter, onMemberClick }) => {

    // 状態を在室に変更するための関数
    async function switchstatus(id) {
        // ユーザーデータを全て取得
        axios.get(baseurl + `/user/get_user/${id}`).then(res => {
            const userData = res.data;
            // 更新後のデータを作成
            if (userData) {
                const updatedUserData = {
                    "name": userData.name,
                    "is_admin": userData.is_admin,
                    "at_office": !userData.at_office,
                    "current_pay": userData.current_pay,
                    "room_id": userData.room_id
                };
                // データを更新
                axios.post(baseurl + `/user/update/${id}`, updatedUserData)
                    .then(res => {
                        setCounter((prev) => !prev);
                    })
                    .catch(err => {
                        console.log('Error updating user Data. ', err)
                    })
            }
        }).catch(err => {
            console.log('Error catching user Data. ', err)
        })
    }

    const handleClick = () => {
        if (onMemberClick) {
            onMemberClick(details.name);
        }
        switchstatus(details.id);
    }

    return (
        <MemberCard name={details.name} atOffice={!!details.at_office} size="lg" onClick={handleClick} />
    );
}

export default Memberrootinlab;
