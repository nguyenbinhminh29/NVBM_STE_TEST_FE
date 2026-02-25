import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ShoppingCart, Package, Clock } from 'lucide-react';
import { POSLayout } from './layouts/POSLayout';
import { ProductList } from './features/products/components/ProductList';
import { POSTerminal } from './features/pos/components/POSTerminal';
import { ShiftManager } from './features/shifts/components/ShiftManager';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<POSLayout />}>
                    <Route index element={
                        <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-in fade-in zoom-in duration-500 p-8 max-w-2xl mx-auto">
                            <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl shadow-xl shadow-indigo-500/30 flex items-center justify-center text-white font-black text-4xl mb-4">
                                NV
                            </div>
                            <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400">
                                Welcome to NVBM Retail
                            </h1>
                            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                Experience next-generation retail management with lightning-fast point of sale, intelligent inventory, and robust shift reconciliation.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                                <Link to="/pos" className="flex flex-col items-center gap-3 p-6 bg-indigo-600 text-white border border-indigo-700 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all transform hover:-translate-y-1">
                                    <ShoppingCart size={32} />
                                    <span className="font-bold">Open POS</span>
                                </Link>

                                <Link to="/products" className="flex flex-col items-center gap-3 p-6 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-2xl hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-md transition-all transform hover:-translate-y-1">
                                    <Package size={32} className="text-emerald-500" />
                                    <span className="font-bold">Catalog</span>
                                </Link>

                                <Link to="/shifts" className="flex flex-col items-center gap-3 p-6 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-2xl hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-md transition-all transform hover:-translate-y-1">
                                    <Clock size={32} className="text-amber-500" />
                                    <span className="font-bold">Shift Mgmt</span>
                                </Link>
                            </div>
                        </div>
                    } />
                    <Route path="products" element={<ProductList />} />
                    <Route path="pos" element={<POSTerminal />} />
                    <Route path="shifts" element={<ShiftManager />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
