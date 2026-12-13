import React from "react";
import MemberCard from "../ui/MemberCard";

// 管理者画面の中のメンバー一人一人の表示を行うコンポーネント
const EachMemberinAdmin = ({ details, baseurl, setChangeView, changeview, setUpdate, setswitchview }) => {
    return (
        <MemberCard
            name={details.name}
            atOffice={false}
            extra={
                <>
                    <div>currentpay: {details.current_pay}</div>
                    <div>id: {details.user_id_inroom}</div>
                </>
            }
        />
    );
};

export default EachMemberinAdmin;
