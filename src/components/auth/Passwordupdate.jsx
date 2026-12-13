import React, { useState } from "react";
import axios from "axios";
import { motion } from "motion/react";
import { LuDoorOpen, LuUser, LuShieldCheck, LuLock, LuKeyRound } from "react-icons/lu";
import PublicLayout from "../ui/PublicLayout";
import AuthCard from "../ui/AuthCard";
import { Field, Input, Alert, Button } from "../ui/Form";
import { fadeUp } from "../ui/motion";

const Passwordupdate = ({ baseurl }) => {
    const [formData, setFormData] = useState({
        roomName: "",
        userName: "",
        roomPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [message, setMessage] = useState(null);
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        setSuccess(false);

        const { roomName, userName, roomPassword, newPassword, confirmPassword } = formData;

        if (newPassword !== confirmPassword) {
            setMessage("新しいパスワードが一致しません。");
            return;
        }

        setLoading(true);
        try {
            await axios.post(`${baseurl}/user/update_password`, {
                room_name: roomName,
                username: userName,
                room_password: roomPassword,
                new_password: newPassword
            });

            setSuccess(true);
            setMessage("パスワードを更新しました。");
            setFormData({
                roomName: "",
                userName: "",
                roomPassword: "",
                newPassword: "",
                confirmPassword: "",
            });
        } catch (error) {
            if (error.response && error.response.data && error.response.data.detail) {
                setMessage(error.response.data.detail);
            } else {
                setMessage("パスワード更新中にエラーが発生しました。");
            }
        }
        setLoading(false);
    };

    return (
        <PublicLayout showLinks={false}>
            <AuthCard icon={LuKeyRound} title="Password Update">
                <Alert type={success ? "success" : "error"}>{message}</Alert>
                <form onSubmit={handleSubmit}>
                    <Field label="Room Name" htmlFor="roomName">
                        <Input icon={LuDoorOpen} id="roomName" name="roomName" value={formData.roomName} onChange={handleChange} required />
                    </Field>
                    <Field label="User Name" htmlFor="userName">
                        <Input icon={LuUser} id="userName" name="userName" value={formData.userName} onChange={handleChange} autoComplete="username" required />
                    </Field>
                    <Field label="Room Admin Password" htmlFor="roomPassword">
                        <Input icon={LuShieldCheck} type="password" id="roomPassword" name="roomPassword" value={formData.roomPassword} onChange={handleChange} required />
                    </Field>
                    <Field label="New Password" htmlFor="newPassword">
                        <Input icon={LuLock} type="password" id="newPassword" name="newPassword" value={formData.newPassword} onChange={handleChange} autoComplete="new-password" required />
                    </Field>
                    <Field label="Confirm New Password" htmlFor="confirmPassword">
                        <Input icon={LuLock} type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} autoComplete="new-password" required />
                    </Field>
                    <motion.div variants={fadeUp}>
                        <Button type="submit" className="btn--block btn--lg" loading={loading}>
                            パスワード更新
                        </Button>
                    </motion.div>
                </form>
            </AuthCard>
        </PublicLayout>
    );
};

export default Passwordupdate;
