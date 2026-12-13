import React from "react";
import Equipmentlistcontent from './Equipmentlistcontent';
import { useState } from "react";
import axios from 'axios';
import { AnimatePresence, motion } from "motion/react";
import { LuPackage, LuCoins, LuPlus } from "react-icons/lu";
import Equipmentdetailview from './Equipmentdetailview';
import { Field, Input, Alert, Button } from "../ui/Form";
import { slideVariants, stagger, fadeUp } from "../ui/motion";

// 画面の並び（リスト → 詳細 → 追加フォーム）でスライド方向を決める
const PANE_ORDER = { list: 0, detail: 1, form: 2 };

const Equipmentviewswitch = ({ switchview, user_id, baseurl, setswitchview }) => {
    const roomname = localStorage.getItem("T-Lab_roomname");
    const initialValues = { bihinmei: "", cost: 0, buyer: 0, bought_data: "", room_name: roomname };
    const [formValues, setFormValues] = useState(initialValues);
    const [message, setMessage] = useState('');
    // 備品の詳細情報の表示を制御するためのスイッチ
    const [isdetailValue, setisdetailvalue] = useState(false);
    // 商品の詳細情報を管理するjson形式の状態変数
    const [detailvalue, setdetailevalue] = useState({ 'id': 0, 'name': '', 'price': 0, 'buyer_id': 0, "room_name": roomname, 'bought_date': '' });
    const state = {
        curDT: new Date().toISOString(),
    }
    const [submitting, setSubmitting] = useState(false);
    const pane = switchview === true ? (isdetailValue === false ? "list" : "detail") : "form";
    const [prevPane, setPrevPane] = useState(pane);
    const [direction, setDirection] = useState(1);
    if (pane !== prevPane) {
        setDirection(PANE_ORDER[pane] > PANE_ORDER[prevPane] ? 1 : -1);
        setPrevPane(pane);
    }

    const handleChange = (e) => {
        e.preventDefault();
        const { name, value } = e.target;
        setFormValues({ ...formValues, [name]: value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        await postEquipmentdata(formValues);
    };

    const postEquipmentdata = async (values) => {
        if (values.bihinmei && values.cost) {
            const postdata = { "name": values.bihinmei, "price": parseInt(values.cost), "buyer_id": parseInt(user_id), room_name: roomname, "bought_date": state.curDT };
            setSubmitting(true);
            axios.post(`${baseurl}/equipment`, postdata).then((response) => {
                setMessage("");
                setswitchview(true);
            })
                .catch((error) => {
                    setMessage('エラーが発生しました(idの確認)')
                })
                .finally(() => setSubmitting(false))
        } else {
            setMessage('入力が完了していません');
        }

    };

    let body;
    if (pane === "list") {
        body = <Equipmentlistcontent user_id={user_id} baseurl={baseurl} setisdetailvalue={setisdetailvalue} setdetailevalue={setdetailevalue} />;
    } else if (pane === "detail") {
        body = <Equipmentdetailview baseurl={baseurl} isdetailValue={isdetailValue} setisdetailvalue={setisdetailvalue} setdetailevalue={setdetailevalue} detailvalue={detailvalue} />;
    } else {
        body = (
            <motion.form className="form-narrow jp" onSubmit={handleSubmit} variants={stagger} initial="hidden" animate="show">
                <motion.h3 className="form-title" variants={fadeUp}>備品追加フォーム</motion.h3>
                <Field>
                    <Input icon={LuPackage} type="text" placeholder="備品名" name="bihinmei" required onChange={(e) => handleChange(e)} aria-label="備品名" />
                </Field>
                <Field>
                    <Input icon={LuCoins} type="number" inputMode="numeric" placeholder="コスト" name="cost" required onChange={(e) => handleChange(e)} aria-label="コスト" />
                </Field>
                <motion.div variants={fadeUp} style={{ marginBottom: message ? "1rem" : 0 }}>
                    <Alert type="error">{message}</Alert>
                </motion.div>
                <motion.div variants={fadeUp}>
                    <Button type="submit" className="btn--block btn--lg" loading={submitting}>
                        <LuPlus />
                        add
                    </Button>
                </motion.div>
            </motion.form>
        );
    }

    return (
        <div className="slide-stage">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.div
                    key={pane === "detail" ? `detail-${detailvalue.id}` : pane}
                    custom={direction}
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                >
                    {body}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

export default Equipmentviewswitch;
