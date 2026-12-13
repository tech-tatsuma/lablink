import React from "react";
import axios from 'axios';
import MembersinAdmin from "./MembersinAdmin";
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from "motion/react";
import { LuWrench, LuUser, LuCoins, LuHash, LuTrash2, LuRefreshCw, LuTriangleAlert } from "react-icons/lu";
import { Field, Input, Button, Toggle } from "../ui/Form";
import { stagger, fadeUp, slideVariants } from "../ui/motion";
import { toast } from "../ui/toast";

// 管理者ページ
const Admin = ({ baseurl }) => {
    const [update, setUpdate] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [users, setUsers] = useState([]);
    const [selectedUserId, setSelectedUserId] = useState("");
    const [paymentAmount, setPaymentAmount] = useState("");
    const [newRoomNumber, setNewRoomNumber] = useState("");
    const roomname = localStorage.getItem("T-Lab_roomname");
    const [userName, setUserName] = useState("");
    const [isAdmin, setIsAdmin] = useState(false);
    const [isDeleteMode, setIsDeleteMode] = useState(false);

    useEffect(() => {
        async function fetchAllMembers() {
            const response = await axios.get(`${baseurl}/user/room_members_from_roomname/${roomname}`);
            if (response.data && Array.isArray(response.data)) {
                response.data.sort((a, b) => b.user_id_inroom - a.user_id_inroom);
                setUsers(response.data);
            }
        }

        fetchAllMembers();
    }, [roomname, baseurl]);


    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const payload = {
                user_id: Number(selectedUserId),
                user_name: userName === "" ? null : userName,
                current_pay: paymentAmount === "" ? null : Number(paymentAmount),
                user_id_inroom: newRoomNumber === "" ? null : Number(newRoomNumber),
                is_admin: isAdmin
            };

            await axios.post(`${baseurl}/user/update_user_payid`, payload);
            setUpdate(prev => !prev);
            toast("更新が完了しました", "success");
        } catch (error) {
            console.error("更新エラー:", error);
            toast("更新中にエラーが発生しました", "error");
        }
        setIsLoading(false);
    };

    const handleRoomDelete = async () => {
        if (window.confirm("本当にこの部屋を削除しますか？この操作は元に戻せません。")) {
            try {
                await axios.delete(`${baseurl}/room/${roomname}`);
                toast("部屋が削除されました。", "success");
                // 必要ならリダイレクト処理など
            } catch (error) {
                console.error("削除エラー:", error);
                toast("部屋の削除に失敗しました。", "error");
            }
        }
    };
    const handleUserDelete = async () => {
        if (!selectedUserId) {
            toast("削除するユーザーを選択してください。", "error");
            return;
        }
    
        if (window.confirm("本当にこのユーザーを削除しますか？")) {
            try {
                await axios.delete(`${baseurl}/user/${selectedUserId}`);
                toast("ユーザーが削除されました。", "success");
                setUpdate(prev => !prev); // 更新をトリガー
                setSelectedUserId("");
                setUserName("");
                setPaymentAmount("");
                setNewRoomNumber("");
                setIsAdmin(false);
            } catch (error) {
                console.error("ユーザー削除エラー:", error);
                toast("ユーザーの削除に失敗しました。", "error");
            }
        }
    };
    

    return (
        <motion.div className="view" variants={stagger} initial="hidden" animate="show">
            {/* Page Heading */}
            <motion.div variants={fadeUp} className="page-head">
                <h1 className="page-title">Dashboard</h1>
            </motion.div>

            <div className="grid grid--2" style={{ alignItems: "start" }}>
                <motion.div variants={fadeUp}>
                    <MembersinAdmin baseurl={baseurl} update={update} setUpdate={setUpdate} />
                </motion.div>

                <motion.div variants={fadeUp} className="card" style={{ overflow: "hidden" }}>
                    <div className="card__header">
                        <h6 className="card__title">
                            <span className="card__title-icon"><LuWrench /></span>
                            管理者設定フォーム
                        </h6>
                        <Toggle
                            id="deleteModeSwitch"
                            checked={isDeleteMode}
                            onChange={() => setIsDeleteMode(!isDeleteMode)}
                            label="スーパーユーザーモード"
                            danger
                        />
                    </div>
                    <div className="card__body slide-stage">
                        <AnimatePresence mode="popLayout" initial={false} custom={isDeleteMode ? 1 : -1}>
                            {isDeleteMode ? (
                                <motion.div key="danger" custom={1} variants={slideVariants} initial="initial" animate="animate" exit="exit">
                                    <div className="danger-zone">
                                        <LuTriangleAlert style={{ fontSize: "1.6rem", color: "var(--danger)" }} />
                                        <Button variant="danger" onClick={handleRoomDelete}>
                                            <LuTrash2 />
                                            部屋を削除
                                        </Button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.form key="form" onSubmit={handleSubmit} custom={-1} variants={slideVariants} initial="initial" animate="animate" exit="exit">
                                    <Field label="ユーザーを選択" htmlFor="adminUserSelect">
                                        <select
                                            id="adminUserSelect"
                                            className="select"
                                            value={selectedUserId}
                                            onChange={(e) => {
                                                const selectedId = e.target.value;
                                                setSelectedUserId(selectedId);
                                                const selectedUser = users.find(u => u.id.toString() === selectedId);
                                                if (selectedUser) {
                                                    setUserName(selectedUser.name || "");
                                                    setIsAdmin(selectedUser.is_admin || false);
                                                } else {
                                                    setUserName("");
                                                    setIsAdmin(false);
                                                }
                                            }}
                                            required
                                        >
                                            <option value="">-- ユーザーを選択 --</option>
                                            {users.map(user => (
                                                <option key={user.id} value={user.id}>
                                                    {user.name}
                                                </option>
                                            ))}
                                        </select>
                                    </Field>
                                    <Field label="ユーザー名（空欄で変更なし）" htmlFor="adminUserName">
                                        <Input
                                            icon={LuUser}
                                            id="adminUserName"
                                            value={userName}
                                            onChange={(e) => setUserName(e.target.value)}
                                            placeholder="例: 山田太郎"
                                        />
                                    </Field>
                                    <Field label="支払い金額（空欄で変更なし）" htmlFor="adminPayment">
                                        <Input
                                            icon={LuCoins}
                                            type="number"
                                            inputMode="numeric"
                                            id="adminPayment"
                                            value={paymentAmount}
                                            onChange={(e) => setPaymentAmount(e.target.value)}
                                            placeholder="例: 1000"
                                        />
                                    </Field>
                                    <Field label="部屋内の新しいユーザー番号（空欄で変更なし）" htmlFor="adminRoomNumber">
                                        <Input
                                            icon={LuHash}
                                            type="number"
                                            inputMode="numeric"
                                            id="adminRoomNumber"
                                            value={newRoomNumber}
                                            onChange={(e) => setNewRoomNumber(e.target.value)}
                                            placeholder="例: 5"
                                        />
                                    </Field>
                                    <Field>
                                        <label className="check" htmlFor="isAdminCheck">
                                            <input
                                                type="checkbox"
                                                id="isAdminCheck"
                                                checked={isAdmin}
                                                onChange={(e) => setIsAdmin(e.target.checked)}
                                            />
                                            管理者権限を付与
                                        </label>
                                    </Field>
                                    <div className="action-row">
                                        <Button type="submit" loading={isLoading}>
                                            <LuRefreshCw />
                                            更新
                                        </Button>
                                        <Button type="button" variant="outline-danger" onClick={handleUserDelete}>
                                            <LuTrash2 />
                                            削除
                                        </Button>
                                    </div>
                                </motion.form>
                            )}
                        </AnimatePresence>
                        <AnimatePresence>
                            {isLoading && (
                                <motion.div className="loading-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                    <span className="spinner" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

export default Admin;
