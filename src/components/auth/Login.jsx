import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { LuDoorOpen, LuLogIn, LuUser, LuLock } from "react-icons/lu";
import PublicLayout from "../ui/PublicLayout";
import AuthCard from "../ui/AuthCard";
import { Field, Input, Alert, Button } from "../ui/Form";
import { fadeUp } from "../ui/motion";
import { motion } from "motion/react";

const Login = ({ backendurl }) => {
    const [formData, setFormData] = useState({
        roomName: "",
        userName: "",
        password: ""
    });
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // 入力値を更新する関数
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // フォーム送信時の処理
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await axios.post(`${backendurl}/user/auth`, {
                roomname: formData.roomName,
                username: formData.userName,
                password: formData.password
            });

            // 認証成功
            if (response.data && typeof response.data === "object") {
                localStorage.setItem("T-lab_username", response.data.name);
                localStorage.setItem("T-lab_userid", response.data.id);
                localStorage.setItem("T-Lab_token", formData.password);
                localStorage.setItem("T-Lab_roomname", formData.roomName);
                navigate("/dashboard"); // ダッシュボードに遷移
            } else {
                // 認証失敗（メッセージを表示）
                console.log("認証失敗:", response.data);
                setMessage(response.data);
            }
        } catch (error) {
            console.error("エラーハンドリング:", error);
            setMessage("Network error or server unreachable.");
        }
        setLoading(false);
    };

    // 自動でログインを行う関数
    useEffect(() => {
        async function autoLogin() {
            const username = localStorage.getItem("T-lab_username");
            const roomname = localStorage.getItem("T-Lab_roomname");
            const password = localStorage.getItem("T-Lab_token");
    
            if (username && roomname && password) {
                try {
                    const response = await axios.post(`${backendurl}/user/auth`, {
                        roomname: roomname,
                        username: username,
                        password: password
                    });
    
                    if (response.data && typeof response.data === "object") {
                        navigate("/dashboard");
                    } else {
                        console.log("自動ログイン失敗:", response.data);
                    }
                } catch (error) {
                    console.error("自動ログイン中のエラー:", error);
                }
            }
        }
    
        autoLogin();
    }, [backendurl, navigate]);

    return (
        <PublicLayout>
            <AuthCard icon={LuLogIn} title="Login">
                <Alert type="error">{message}</Alert>
                <form onSubmit={handleSubmit}>
                    <Field label="Room Name" htmlFor="roomName">
                        <Input icon={LuDoorOpen} id="roomName" name="roomName" value={formData.roomName} onChange={handleChange} autoComplete="organization" required />
                    </Field>
                    <Field label="User Name" htmlFor="userName">
                        <Input icon={LuUser} id="userName" name="userName" value={formData.userName} onChange={handleChange} autoComplete="username" required />
                    </Field>
                    <Field label="Password" htmlFor="password">
                        <Input icon={LuLock} type="password" id="password" name="password" value={formData.password} onChange={handleChange} autoComplete="current-password" required />
                    </Field>
                    <motion.div variants={fadeUp}>
                        <Button type="submit" className="btn--block btn--lg" loading={loading}>
                            Login
                        </Button>
                    </motion.div>
                </form>
            </AuthCard>
        </PublicLayout>
    );
};

export default Login;
