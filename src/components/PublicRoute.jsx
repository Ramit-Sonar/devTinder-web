import {  Outlet, useOutletContext } from "react-router";


const PublicRoute = () => {
    const { authChecked } = useOutletContext();

    if (!authChecked) {
        return <div>Loading...</div>;
    }


    return <Outlet />;
};

export default PublicRoute;