import React from 'react'
import NavBar from '../components/layout/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import ChatBot from '../components/ChatBot' 

export default function PublicLayout() {
    return (
        <>
            <NavBar />
            <main>
                <Outlet />
            </main>
            <ChatBot />
            <Footer />
        </>
    )
}