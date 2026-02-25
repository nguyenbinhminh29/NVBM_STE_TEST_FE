import { useState, useEffect } from 'react';
import { Clock, Play, Square, FileText, CheckCircle2, Loader2 } from 'lucide-react';
import { useShiftStore } from '@/store/useShiftStore';
import { openShift, closeShift } from '../api/shiftApi';

export const ShiftManager = () => {
    const { currentShift, isShiftOpen, setShift, clearShift } = useShiftStore();
    const [startingCash, setStartingCash] = useState<number>(0);
    const [actualCash, setActualCash] = useState<number>(0);
    const [loading, setLoading] = useState(false);

    // Sync local state if shift is open
    useEffect(() => {
        if (isShiftOpen && currentShift) {
            setStartingCash(currentShift.startingCash);
        }
    }, [isShiftOpen, currentShift]);

    const handleOpenShift = async () => {
        if (startingCash < 0) return alert("Starting cash cannot be negative.");

        setLoading(true);
        try {
            const res = await openShift({
                userId: '11111111-1111-1111-1111-111111111111', // Admin/User ID
                posDeviceId: 'POS-ONLINE-01',
                startingCash: startingCash
            });

            if (res.success) {
                setShift(res.data);
                alert('Shift opened successfully in database');
            } else {
                alert(res.message || 'Failed to open shift');
            }
        } catch (error: any) {
            const errorMsg = error.response?.data?.message || error.response?.data?.errorMessage || 'Connection to Shift API failed';
            alert(errorMsg);
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleCloseShift = async () => {
        if (!currentShift) return;

        setLoading(true);
        try {
            const res = await closeShift(currentShift.id, {
                actualCash: actualCash
            });

            if (res.success) {
                clearShift();
                alert('Shift closed and saved to database');
                setStartingCash(0);
                setActualCash(0);
            } else {
                alert(res.message || 'Failed to close shift');
            }
        } catch (error: any) {
            const errorMsg = error.response?.data?.message || error.response?.data?.errorMessage || 'Connection to Shift API failed';
            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const expectedCash = startingCash + 0; // In real app, add total sales here

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight">Shift Management</h1>
                <p className="text-muted-foreground mt-1">Control your terminal sessions and cash drawer (Connected to Backend).</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Status Card */}
                <div className="md:col-span-1 bg-white dark:bg-slate-800 rounded-2xl p-6 border shadow-sm flex flex-col items-center justify-center text-center space-y-4">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center ${isShiftOpen ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'}`}>
                        <Clock size={40} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold">Current Status</h3>
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold mt-2 ${isShiftOpen ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
                            {isShiftOpen ? (
                                <><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Open</>
                            ) : (
                                <><span className="w-2 h-2 rounded-full bg-slate-400"></span> Closed</>
                            )}
                        </span>
                        {isShiftOpen && currentShift && (
                            <p className="text-[10px] text-slate-400 mt-2 font-mono truncate max-w-[120px]">
                                ID: {currentShift.id.split('-')[0]}...
                            </p>
                        )}
                    </div>
                </div>

                {/* Action Form */}
                <div className="md:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border shadow-sm overflow-hidden">
                    {!isShiftOpen ? (
                        <div className="p-6 md:p-8 space-y-6">
                            <div>
                                <h3 className="text-xl font-bold flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                                    <Play size={24} />
                                    Open New Shift
                                </h3>
                                <p className="text-sm text-slate-500 mt-1">Enter the starting float in the cash drawer.</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Starting Cash (VND)</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={startingCash}
                                    onChange={(e) => setStartingCash(Number(e.target.value))}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow text-lg font-mono text-emerald-600 dark:text-emerald-400 font-bold"
                                    placeholder="0"
                                />
                            </div>

                            <button
                                onClick={handleOpenShift}
                                disabled={loading}
                                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/30 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70"
                            >
                                {loading && <Loader2 className="animate-spin" size={20} />}
                                {loading ? 'Processing...' : 'Open Shift'}
                            </button>
                        </div>
                    ) : (
                        <div className="p-6 md:p-8 space-y-6 bg-slate-50/50 dark:bg-slate-800/50">
                            <div className="flex items-center justify-between border-b pb-4">
                                <div>
                                    <h3 className="text-xl font-bold flex items-center gap-2 text-rose-600 dark:text-rose-400">
                                        <Square size={24} />
                                        Close Current Shift
                                    </h3>
                                    <p className="text-sm text-slate-500 mt-1">Reconcile cash drawer and finalize terminal session.</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-slate-500">Expected System Float</p>
                                    <p className="text-2xl font-mono font-black text-slate-800 dark:text-slate-200">
                                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(expectedCash)}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Actual Counted Cash (VND)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={actualCash}
                                        onChange={(e) => setActualCash(Number(e.target.value))}
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-900 border-2 border-slate-200 focus:border-rose-500 rounded-xl outline-none transition-colors text-lg font-mono text-emerald-600 dark:text-emerald-400 font-bold"
                                        placeholder="Enter physical cash amount"
                                    />
                                </div>

                                {/* Variance Calc */}
                                {actualCash > 0 && (
                                    <div className={`p-4 rounded-xl flex items-start gap-3 border ${(actualCash - expectedCash) === 0
                                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-400'
                                        : 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-400'
                                        }`}>
                                        {((actualCash - expectedCash) === 0) ? <CheckCircle2 className="mt-0.5" /> : <FileText className="mt-0.5" />}
                                        <div>
                                            <h4 className="font-bold">Variance Report</h4>
                                            <p className="text-sm mt-1">
                                                Difference: <strong>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(actualCash - expectedCash)}</strong>
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={handleCloseShift}
                                disabled={loading}
                                className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-rose-500/30 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70"
                            >
                                {loading && <Loader2 className="animate-spin" size={20} />}
                                {loading ? 'Processing...' : 'Confirm End of Shift'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

