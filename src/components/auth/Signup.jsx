import React, { useState } from "react";
import axios from "axios";
import { motion } from "motion/react";
import { LuDoorOpen, LuKeyRound, LuUser, LuLock, LuUserPlus } from "react-icons/lu";
import PublicLayout from "../ui/PublicLayout";
import AuthCard from "../ui/AuthCard";
import { Field, Input, Alert, Button } from "../ui/Form";
import { fadeUp } from "../ui/motion";

const Signup = ({ backendurl }) => {
    const [formData, setFormData] = useState({
        roomName: "",
        roomKey: "",
        userName: "",
        password: "",
        confirmPassword: "",
    });
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // 入力変更時のハンドラー
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // フォーム送信時のハンドラー
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (formData.password !== formData.confirmPassword) {
            setMessage("Passwords do not match!");
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(`${backendurl}/user/signup`, {
                roomname: formData.roomName,
                roomkey: formData.roomKey,
                username: formData.userName,
                password: formData.password,
            });

            setMessage(`Account created successfully! Welcome, ${response.data.name}.`);
        } catch (error) {
            if (error.response) {
                setMessage(error.response.data.detail || "Failed to create account.");
            } else {
                setMessage("Network error or server unreachable.");
            }
        }
        setLoading(false);
    };

    return (
        <PublicLayout>
            <AuthCard icon={LuUserPlus} title="Sign Up">
                <Alert type={typeof message === "string" && message.startsWith("Account created") ? "success" : "info"}>{message}</Alert>
                <form onSubmit={handleSubmit}>
                    <Field label="Room Name" htmlFor="roomName">
                        <Input icon={LuDoorOpen} id="roomName" name="roomName" value={formData.roomName} onChange={handleChange} required />
                    </Field>
                    <Field label="Room Key" htmlFor="roomKey">
                        <Input icon={LuKeyRound} id="roomKey" name="roomKey" value={formData.roomKey} onChange={handleChange} required />
                    </Field>
                    <Field label="User Name" htmlFor="userName">
                        <Input icon={LuUser} id="userName" name="userName" value={formData.userName} onChange={handleChange} autoComplete="username" required />
                    </Field>
                    <Field label="Password" htmlFor="password">
                        <Input icon={LuLock} type="password" id="password" name="password" value={formData.password} onChange={handleChange} autoComplete="new-password" required />
                    </Field>
                    <Field label="Confirm Password" htmlFor="confirmPassword">
                        <Input icon={LuLock} type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} autoComplete="new-password" required />
                    </Field>
                    <motion.div variants={fadeUp}>
                        <Button type="submit" className="btn--block btn--lg" loading={loading}>
                            Create Account
                        </Button>
                    </motion.div>
                </form>
            </AuthCard>
        </PublicLayout>
    );
};

export default Signup;
