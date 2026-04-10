import React from 'react'
import NavBar from '../components/layout/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import ChatBot from '../components/ChatBot' // تأكد من المسار اللي حفظت فيه ملف البوت

export default function PublicLayout() {
    return (
        <>
            <NavBar />

            {/* عرض محتوى الصفحات */}
            <main>
                <Outlet />
            </main>

            {/* الـ ChatBot هيظهر هنا فوق كل حاجة في الصفحة */}
            <ChatBot />

            <Footer />
        </>
    )
}