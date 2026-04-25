import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";
import { BrowserRouter } from "react-router-dom";
import ScrollToTop from "./utils/scroll-top"; 

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toaster position="top" />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;