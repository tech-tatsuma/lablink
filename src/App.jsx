import React, { useRef } from "react";
import { Routes, Route, useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Root from "./components/dashboard/Root";
import axios from "axios";
import { useEffect } from "react";
import Dashboardinlabroot from "./components/inlab/Dashboardinlabroot";
import Attendancecontent from "./components/attendance/Attendancecontent";
import Homecontent from "./components/home/homecontent"
import RoomCreate from "./components/auth/RoomCreate";
import RoomPassword from "./components/auth/RoomPassword";
import Signup from "./components/auth/Signup";
import Login from "./components/auth/Login";
import Passwordupdate from "./components/auth/Passwordupdate";
import Toaster from "./components/ui/Toaster";
import { pageVariants } from "./components/ui/motion";

// API requests stay on the same origin and are forwarded by Netlify Functions.
const baseurl = "/api";

// 画面の並び順（遷移方向＝スライド方向の判定に使用）
const ROUTE_ORDER = [
  ["/roomcreate", 1],
  ["/roomcheck", 2],
  ["/signup", 3],
  ["/login", 4],
  ["/passupdate", 5],
  ["/dashboard/inlab", 7],
  ["/dashboard", 6],
  ["/atofficechange", 6],
  ["/attendance-info", 8],
  ["/qr-scanned", 8],
];

const routeIndex = (pathname) => {
  if (pathname === "/") return 0;
  const hit = ROUTE_ORDER.find(([path]) => pathname.startsWith(path));
  return hit ? hit[1] : 9;
};

// アプリのルーティングを管理するメインコンポーネント
const App = () => {
  const location = useLocation();
  const index = routeIndex(location.pathname);
  const prevIndex = useRef(index);
  const direction = useRef(1);

  // 前の画面より「先」の画面なら右から、「前」の画面なら左からスライドさせる
  if (prevIndex.current !== index) {
    direction.current = index > prevIndex.current ? 1 : -1;
    prevIndex.current = index;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="route-stage" style={{ perspective: 1600 }}>
        <AnimatePresence initial={false} custom={direction.current}>
          <motion.div
            key={location.pathname}
            className="route-page"
            custom={direction.current}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* アプリケーションのルート（ページのURL）を定義します。 */}
            <Routes location={location}>
              {/* 各ルート(ページ)に対応するコンポーネントを定義 */}
              <Route exact path="/" element={<Home />} />
              <Route exact path="/login" element={<LoginRoute />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/atofficechange" element={<Atofficechange />} />
              <Route path="/dashboard/inlab" element={<Dashboardinlab />} />
              <Route path="/attendance-info/:roomname" element={<Attendance />} />
              <Route exect path='/qr-scanned/:roomname' element={<QRScanned />} />
              <Route path="/signup" element={<SignUpRoute />} />
              <Route path="/roomcreate" element={<RoomCreateRoute />} />
              <Route path="/roomcheck" element={<RoomCheckRoute />} />
              <Route path="/passupdate" element={<PasswordUpdateRoute />} />
              <Route path="/*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </div>
      <Toaster />
    </MotionConfig>
  );
}

export default App;

// QRコードスキャン時に実行されるコンポーネント（画面表示なしでリダイレクト処理のみ）
const QRScanned = () => {
  const { roomname } = useParams();

  useEffect(() => {
    localStorage.setItem("qrScanned", "true");
    window.location.href = `/attendance-info/${roomname}`;
  }, [roomname]);

  return null;
};

// 新規登録ページのコンポーネント
const SignUpRoute = () => {
  return (
    <div>
      <Signup backendurl={baseurl} />
    </div>
  );
}

// ホーム画面のコンポーネント
const Home = () => {
  return (
    <div>
      <Homecontent />
    </div>
  );
};

// ログインフォームのコンポーネント
const LoginRoute = () => {
  return (
    <div>
      <Login backendurl={baseurl} />
    </div>
  );
};

const RoomCreateRoute = () => {
  return (
    <div>
      <RoomCreate backendurl={baseurl} />
    </div>
  );
}

const RoomCheckRoute = () => {
  return (
    <div>
      <RoomPassword backendurl={baseurl} />
    </div>
  );
}

// 出席管理のページのコンポーネント
const Attendance = () => {
  const navigate = useNavigate();
  const { roomname } = useParams();

  useEffect(() => {
    // ローカルストレージ内のqrScanned値の確認
    if (localStorage.getItem("qrScanned") !== "true") {
      // 存在しない場合、ユーザーをリダイレクト
      navigate('/notfound');
    } else {
      // QRコードがスキャンされている場合、ローカルストレージからフラグを削除
      localStorage.removeItem("qrScanned");
    }
  }, [navigate]);

  return (
    <div>
      <Attendancecontent baseurl={baseurl} roomname={roomname} />
    </div>
  );
}

// ユーザーダッシュボードコンポーネント
const Dashboard = () => {
  return (
    <div>
      <Root baseurl={baseurl} />
    </div>
  );

};

// 在室状況の切り替えコンポーネント
export const Atofficechange = () => {
  const navigate = useNavigate();
  useEffect(() => {
    async function changestatus() {
      const userid = localStorage.getItem('T-lab_userid') || "";
      try {
        const response = await axios.post(`${baseurl}/user/atoffice_switch`, {
          user_id: userid
        });
        console.log(response.data);
        navigate("/dashboard");
      } catch (error) {
        console.error(error);
      }
    }

    changestatus();

  }, [navigate]);
  return null;
};

// 404ページのコンポーネント
const NotFound = () => {
  return (
    <div className="nf">
      <motion.div
        className="nf__code"
        initial={{ scale: 0.6, opacity: 0, rotate: -6 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
      >
        <motion.span
          style={{ display: "inline-block" }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          404
        </motion.span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        style={{ display: "grid", gap: "0.35rem" }}
      >
        <p className="nf__lead">Page Not Found</p>
        <p className="nf__text">君は見てはいけないものを見ているね</p>
        <p className="nf__text">大人しく自分の場所に戻るんだ...</p>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        <Link to="/" className="btn btn--primary">ホームへ</Link>
      </motion.div>
    </div>
  );
}

// 研究室内のダッシュボードのコンポーネント
const Dashboardinlab = () => {

  return (
    <div>
      <Dashboardinlabroot baseurl={baseurl} />
    </div>
  )
}

const PasswordUpdateRoute = () => {
  return (
    <div>
      <Passwordupdate baseurl={baseurl} />
    </div>
  )
}
