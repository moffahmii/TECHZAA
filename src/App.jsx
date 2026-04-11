import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";
import { BrowserRouter } from "react-router-dom";
import ScrollToTop from "./utils/scroll-top"; // تأكد من المسار الصحيح للملف

function App() {
  return (
    <BrowserRouter>
      {/* 1. المكون يوضع هنا داخل الراوتر وفوق المسارات */}
      <ScrollToTop />

      <Toaster position="top" />

      {/* 2. الـ Routes تعمل الآن ومعها ميزة الصعود للأعلى */}
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;