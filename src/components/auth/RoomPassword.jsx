import React, { useState } from "react";
import axios from "axios";
import { motion } from "motion/react";
import { LuDoorOpen, LuLock, LuKeyRound } from "react-icons/lu";
import PublicLayout from "../ui/PublicLayout";
import AuthCard from "../ui/AuthCard";
import SecretBox from "../ui/SecretBox";
import { Field, Input, Alert, Button } from "../ui/Form";
import { fadeUp } from "../ui/motion";
import { toast } from "../ui/toast";

const RoomPassword = ({backendurl}) => {
    const [roomName, setRoomName] = useState("");
    const [password, setPassword] = useState("");
    const [roomData, setRoomData] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setRoomData(null);
        setLoading(true);

        try {
            const response = await axios.post(`${backendurl}/room/get_room_info`, {
                room_name: roomName,
                password: password
            });
            setRoomData(response.data);
        } catch (error) {
            console.error("Error fetching room info:", error);
            setError("部屋が見つかりません。Room Name または Password が間違っています。");
        }
        setLoading(false);
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        toast("コピーしました: " + text, "success");
    };

    return (
        <PublicLayout>
            <AuthCard icon={LuKeyRound} title="Room Password Checker">
                <form onSubmit={handleSubmit}>
                    <Field label="Room Name" htmlFor="roomName">
                        <Input icon={LuDoorOpen} id="roomName" value={roomName} onChange={(e) => setRoomName(e.target.value)} required />
                    </Field>
                    <Field label="Password" htmlFor="password">
                        <Input icon={LuLock} type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </Field>
                    <motion.div variants={fadeUp}>
                        <Button type="submit" className="btn--block btn--lg" loading={loading}>
                            Submit
                        </Button>
                    </motion.div>
                </form>

                <div style={{ marginTop: error ? "1.2rem" : 0 }}>
                    <Alert type="error">{error}</Alert>
                </div>

                {roomData && (
                    <SecretBox
                        note="Room Password は通常アカウント作成用、Admin Password は管理者アカウント作成用です。コピーして適切に管理してください。"
                        rows={[
                            { label: "Room Password", value: roomData.user_password },
                            { label: "Admin Password", value: roomData.admin_password },
                        ]}
                        onCopy={copyToClipboard}
                    />
                )}
            </AuthCard>
        </PublicLayout>
    );
}

export default RoomPassword;
