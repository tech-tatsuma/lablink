import React from "react";
import Dashboardview from "./Dashboardview";
import Equipmentview from "./../equipments/Equipmentview";
import Admin from "./../admins/Admin";

const Content = ({
    isHome,
    isAdminView,
    user_id,
    baseurl,
    monthpay,
}) => {
    // 管理者画面を選択している場合
    if (isAdminView) {
        return <Admin baseurl={baseurl} monthpay={monthpay} />;
    }

    // ダッシュボードを選択している場合
    if (isHome) {
        return <Dashboardview user_id={user_id} baseurl={baseurl} />;
    }

    // 備品画面を選択している場合
    return <Equipmentview user_id={user_id} baseurl={baseurl} monthpay={monthpay} />;
};

export default Content;
