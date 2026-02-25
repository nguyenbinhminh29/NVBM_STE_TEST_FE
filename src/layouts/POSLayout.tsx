import { Link, Outlet } from 'react-router-dom';
import { Package, ShoppingCart, LayoutGrid, Clock, LogOut } from 'lucide-react';

export const POSLayout = () => {
    return (
        <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 overflow-hidden">
            {/* Sidebar Navigation */}
            <aside className="w-20 md:w-64 flex flex-col items-center md:items-start p-4 bg-white dark:bg-slate-800 border-r shadow-sm flex-shrink-0 transition-all">
                <div className="w-full flex items-center justify-center md:justify-start gap-3 mb-10 mt-2 px-2">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-bold text-white shadow-md">
                        NV
                    </div>
                    <span className="hidden md:block font-extrabold text-xl tracking-wide">NVBM Retail</span>
                </div>

                <nav className="flex-1 w-full space-y-3">
                    <NavItem to="/" icon={<LayoutGrid />} label="Dashboard" />
                    <NavItem to="/products" icon={<Package />} label="Products" />
                    <NavItem to="/pos" icon={<ShoppingCart />} label="POS Terminal" />
                    <NavItem to="/shifts" icon={<Clock />} label="Shifts" />
                </nav>

                <div className="w-full pt-4 border-t mt-auto">
                    <button className="w-full flex justify-center md:justify-start items-center gap-3 p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors">
                        <LogOut size={22} />
                        <span className="hidden md:block font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0 bg-slate-50 dark:bg-slate-950">
                <header className="h-16 bg-white dark:bg-slate-800 border-b flex items-center px-6 shadow-sm shrink-0">
                    <h2 className="text-xl font-semibold opacity-90">Store Dashboard</h2>
                    <div className="ml-auto flex items-center gap-4">
                        <span className="text-sm font-medium px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 rounded-full flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Gateway Online
                        </span>
                        <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-indigo-500 cursor-pointer shadow-sm overflow-hidden flex items-center justify-center">
                            <span className="text-xs font-bold text-slate-500">AD</span>
                        </div>
                    </div>
                </header>
                <div className="flex-1 overflow-auto p-6 md:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

const NavItem = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
    <Link
        to={to}
        className="flex items-center justify-center md:justify-start gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-amber-400 font-medium group"
    >
        <div className="group-hover:scale-110 transition-transform">{icon}</div>
        <span className="hidden md:block">{label}</span>
    </Link>
);
