import { Outlet } from "react-router";
import Footer from "../components/shared/Footer";

const AuthLayout = () => {
    return (
        <>
            <Outlet />
            <Footer />
        </>
    )
}

export default AuthLayout;