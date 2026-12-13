import React, { useState } from "react";
import axios from "axios";
import { motion } from "motion/react";
import { LuDoorOpen, LuLock, LuSparkles } from "react-icons/lu";
import PublicLayout from "../ui/PublicLayout";
import AuthCard from "../ui/AuthCard";
import SecretBox from "../ui/SecretBox";
import { Field, Input, Button } from "../ui/Form";
import { fadeUp } from "../ui/motion";
import { toast } from "../ui/toast";

const RoomCreate = ({ backendurl }) => {
    const [roomName, setRoomName] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [roomData, setRoomData] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast("パスワードが一致しません。", "error");
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(`${backendurl}/room`, {
                name: roomName,
                room_password: password
            });
            setRoomData(response.data);
            toast("ルームが作成されました。", "success");
        } catch (error) {
            console.error("Error creating room:", error);
            toast("Room Nameが重複しています。他のRoom Nameを入力してください。", "error");
        }
        setLoading(false);
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        toast("コピーしました: " + text, "success");
    };

    return (
        <PublicLayout>
            <AuthCard icon={LuSparkles} title="Create Room">
                <form onSubmit={handleSubmit}>
                    <Field label="Room Name" htmlFor="roomName">
                        <Input icon={LuDoorOpen} id="roomName" value={roomName} onChange={(e) => setRoomName(e.target.value)} required />
                    </Field>
                    <Field label="Password" htmlFor="password">
                        <Input icon={LuLock} type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />
                    </Field>
                    <Field label="Confirm Password" htmlFor="confirmPassword">
                        <Input icon={LuLock} type="password" id="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" required />
                    </Field>
                    <motion.div variants={fadeUp}>
                        <Button type="submit" className="btn--block btn--lg" loading={loading}>
                            Create Room
                        </Button>
                    </motion.div>
                </form>
                {roomData && (
                    <SecretBox
                        note="Room PasswordはRoom内の通常アカウントを作成する際に、Admin Passwordは管理者アカウントを作成する際に利用します。コピーして適切に管理してください。"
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

export default RoomCreate;
