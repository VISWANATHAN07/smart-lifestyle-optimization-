import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = () => {
    return (
        <div className="flex w-full h-screen bg-dashboard overflow-hidden">
            <Sidebar />
            <main className="flex-1 p-8 md:p-10 h-full overflow-y-auto relative text-foreground">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
