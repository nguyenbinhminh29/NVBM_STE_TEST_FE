import { useState, useEffect } from 'react';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useProducts } from '@/features/products/api/getProducts';
import { calculateOrder } from '../api/calculateOrder';
import { reserveInventory } from '../api/reserveInventory';
import { lookupBarcode } from '../api/lookupBarcode';

export const POSTerminal = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [isLookingUpBarcode, setIsLookingUpBarcode] = useState(false);
    const { data: productsData, isLoading } = useProducts(1, 20, searchTerm);
    const cart = useCartStore();

    // Recalculate promotions whenever cart items change
    useEffect(() => {
        const updatePromotions = async () => {
            if (cart.items.length === 0) {
                cart.setPromotionResults(null);
                return;
            }

            try {
                const request = {
                    items: cart.items.map(item => ({
                        productId: item.productId,
                        uomId: item.uomId,
                        quantity: item.quantity
                    }))
                };
                const response = await calculateOrder(request);
                if (response.success) {
                    cart.setPromotionResults(response.data);
                }
            } catch (error) {
                console.error("Failed to calculate promotions:", error);
            }
        };

        const timeoutId = setTimeout(updatePromotions, 300); // Debounce API calls
        return () => clearTimeout(timeoutId);
    }, [cart.items]);

    const handleAddProduct = (product: any) => {
        cart.addItem({
            productId: product.id,
            name: product.name,
            uomId: product.baseUomId,
            price: product.minPrice,
            quantity: 1,
        });
    };

    const handleCheckout = async () => {
        if (cart.items.length === 0) return;

        setIsCheckingOut(true);
        const orderId = crypto.randomUUID(); // Idempotency key base

        try {
            // Reserve inventory for all items in parallel
            const reservationPromises = cart.items.map(item =>
                reserveInventory(
                    item.productId,
                    item.uomId,
                    item.quantity,
                    `${orderId}-${item.productId}`
                )
            );

            await Promise.all(reservationPromises);

            const total = cart.promotionResults?.grandTotal ?? cart.getTotal();
            alert(`✅ Order processed successfully! Inventory deducted.\nTotal: ${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}`);
            cart.clearCart();
        } catch (error: any) {
            console.error("Checkout failed:", error);
            const msg = error.response?.data?.errorMessage || error.message || "Unknown error";
            alert(`⚠️ Failed to process order. Reason: ${msg}`);
        } finally {
            setIsCheckingOut(false);
        }
    };

    return (
        <div className="w-full h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Left: Product Selection */}
            <div className="flex-1 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg">
                        <ShoppingBag size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">New Sale</h2>
                        <p className="text-sm text-slate-500">Select items to add to cart</p>
                    </div>
                </div>

                <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input
                        type="text"
                        value={searchTerm}
                        placeholder="Scan barcode or search products..."
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={async (e) => {
                            if (e.key === 'Enter' && searchTerm.trim() !== '') {
                                e.preventDefault();
                                setIsLookingUpBarcode(true);
                                try {
                                    const res = await lookupBarcode(searchTerm.trim());
                                    if (res.success && res.data) {
                                        cart.addItem({
                                            productId: res.data.productId,
                                            name: res.data.name,
                                            uomId: res.data.uomId,
                                            price: res.data.price,
                                            quantity: 1,
                                        });
                                        setSearchTerm(''); // Clear scanner input
                                    }
                                } catch (error) {
                                    // If barcode not found, it keeps it as a search term
                                    console.log("Barcode not found, falling back to search.");
                                } finally {
                                    setIsLookingUpBarcode(false);
                                }
                            }
                        }}
                        className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500 rounded-xl outline-none shadow-sm transition-shadow text-lg"
                        autoFocus
                    />
                    {isLookingUpBarcode && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                            Scanning...
                        </div>
                    )}
                </div>

                <div className="flex-1 overflow-y-auto pr-2 pb-4">
                    {isLoading ? (
                        <div className="h-full flex items-center justify-center text-slate-400">Loading products...</div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                            {productsData?.items?.map((prod) => (
                                <div
                                    key={prod.id}
                                    onClick={() => handleAddProduct(prod)}
                                    className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-600 transition-all cursor-pointer group flex flex-col h-full active:scale-95"
                                >
                                    <div className="w-full h-24 bg-slate-50 dark:bg-slate-900 rounded-lg mb-3 flex items-center justify-center text-slate-300 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 transition-colors">
                                        <ShoppingBag size={32} className="opacity-50" />
                                    </div>
                                    <h3 className="font-semibold text-slate-800 dark:text-slate-200 line-clamp-2 leading-tight flex-1">{prod.name}</h3>
                                    <div className="mt-2 flex items-center justify-between">
                                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(prod.minPrice)}
                                        </span>
                                        <button className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {(!productsData?.items || productsData?.items.length === 0) && (
                                <div className="col-span-full py-12 text-center text-slate-500 bg-white dark:bg-slate-800 rounded-xl border border-dashed">
                                    No products found for "{searchTerm}"
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Right: Cart Panel */}
            <div className="w-full lg:w-[400px] xl:w-[480px] bg-white dark:bg-slate-800 rounded-2xl border shadow-xl flex flex-col overflow-hidden shrink-0">
                <div className="bg-slate-50 dark:bg-slate-800/80 p-4 border-b flex justify-between items-center">
                    <h3 className="font-bold text-lg">Current Order</h3>
                    <span className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-400 py-1 px-3 rounded-full text-xs font-bold">
                        {cart.items.reduce((sum, item) => sum + item.quantity, 0)} Items
                    </span>
                </div>

                <div className="flex-1 overflow-y-auto p-2">
                    {cart.items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                            <ShoppingBag size={48} className="opacity-20" />
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {cart.items.map((item) => (
                                <div key={`${item.productId}-${item.uomId}`} className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 border rounded-xl shadow-sm group">
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                                        <p className="text-emerald-600 dark:text-emerald-400 font-medium text-sm">
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 p-1 rounded-lg border">
                                        <button
                                            onClick={() => {
                                                if (item.quantity > 1) {
                                                    cart.addItem({ ...item, quantity: -1 });
                                                } else {
                                                    cart.removeItem(item.productId, item.uomId);
                                                }
                                            }}
                                            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm text-slate-600 dark:text-slate-300 transition-all"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                                        <button
                                            onClick={() => cart.addItem({ ...item, quantity: 1 })}
                                            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm text-slate-600 dark:text-slate-300 transition-all"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => cart.removeItem(item.productId, item.uomId)}
                                        className="w-8 h-8 flex items-center justify-center rounded-md text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all opacity-0 group-hover:opacity-100"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Totals & Actions */}
                <div className="p-4 border-t bg-slate-50 dark:bg-slate-800/50 space-y-4">
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-slate-500">
                            <span>Subtotal</span>
                            <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(cart.promotionResults?.subTotal ?? cart.getTotal())}</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                            <span>Tax (VAT 0%)</span>
                            <span>0 ₫</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                            <span>Discount</span>
                            <span className="text-emerald-500">
                                -{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(cart.promotionResults?.totalDiscount ?? 0)}
                            </span>
                        </div>
                        <div className="flex justify-between items-end pt-2 border-t border-dashed border-slate-300 dark:border-slate-600">
                            <span className="font-semibold text-slate-700 dark:text-slate-300">Total</span>
                            <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400">
                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(cart.promotionResults?.grandTotal ?? cart.getTotal())}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                        <button
                            disabled={cart.items.length === 0 || isCheckingOut}
                            onClick={handleCheckout}
                            className="col-span-1 py-4 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:hover:bg-emerald-900/50 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Banknote size={20} />
                            {isCheckingOut ? 'Processing...' : 'Cash'}
                        </button>
                        <button
                            disabled={cart.items.length === 0 || isCheckingOut}
                            onClick={handleCheckout}
                            className="col-span-1 py-4 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <CreditCard size={20} />
                            {isCheckingOut ? 'Processing...' : 'Card Pay'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
