import React from "react";
import MemberCard from "../ui/MemberCard";

// 研究室の中にいるか否かでカードの見た目を切り替える
const Mamberroot = ({ details }) => (
    <MemberCard name={details.name} atOffice={!!details.at_office} />
);

export default Mamberroot;
