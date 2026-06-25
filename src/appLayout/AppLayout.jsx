import { Outlet } from "react-router-dom"
import { Navbar } from "../components/Navbar"
import { ScrollToTop } from "../components/ScrollToTop"
import { Footer } from "../components/Footer"

export const AppLayout = () => {
    return (
        <div className="min-h-screen bg-gray-950 font-sans">
            <ScrollToTop />
            <Navbar />

            <main>
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}