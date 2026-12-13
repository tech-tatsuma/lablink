import React from "react";
import { LuPiggyBank } from "react-icons/lu";
import StatCard from "./StatCard";

const Remainingmoney = ({ remaining }) => {
    return <StatCard label="会計余剰金" value={remaining} icon={LuPiggyBank} tone="warning" />;
};

export default Remainingmoney;
