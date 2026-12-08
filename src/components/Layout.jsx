import { Outlet } from "react-router";
import Footer from "./layout/Footer";
import Header from "./layout/Header";

export default function Layout() {
    return(
        <>
            <Header />
            <main className="pt-16">
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}