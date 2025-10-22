import { Outlet } from "react-router-dom"
import { Header } from "../components/Header/Header"
import { HelmetProvider } from '@dr.pogodin/react-helmet';
import { Helmet } from '@dr.pogodin/react-helmet';

export const Layout = () => {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <link rel="preconnect" href="https://fonts.googleapis.com" />
                    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet" />
                </Helmet>
                <Header />
                <Outlet />
            </HelmetProvider>
        </>
    )
}