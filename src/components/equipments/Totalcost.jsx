import React from "react";
import { LuReceipt } from "react-icons/lu";
import StatCard from "./StatCard";

const Totalcost = ({ totalcost }) => {
    return <StatCard label="総備品コスト" value={totalcost ? totalcost : 0} icon={LuReceipt} tone="success" />;
};

export default Totalcost;
