import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// 1. استيراد الـ AppProvider الموحد فقط
import { AppProvider } from './context/AppContext.jsx'

// 2. تشغيل الـ Seed (تأكد أن الدالة موجودة في utils)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 3. تغليف التطبيق بـ AppProvider فقط وحذف CartProvider */}
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>
)