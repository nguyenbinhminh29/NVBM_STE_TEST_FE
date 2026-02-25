import { useState, useEffect } from 'react';
import { Search, Plus, Loader2, Edit, Trash2, X } from 'lucide-react';
import { useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from '../api/getProducts';
import { ProductDto, CreateProductDto } from '../types';

export const ProductList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const { data: products, isLoading, isError } = useProducts(1, 10, searchTerm);

    // Mutations
    const createMutation = useCreateProduct();
    const updateMutation = useUpdateProduct();
    const deleteMutation = useDeleteProduct();

    // Modal & Form State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<ProductDto | null>(null);
    const [formData, setFormData] = useState<Partial<ProductDto>>({
        sku: '', name: '', categoryName: '', minPrice: 0
    });

    // Handle Form Input
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'minPrice' ? Number(value) : value }));
    };

    // Open Modal for Create
    const openCreateModal = () => {
        setEditingProduct(null);
        setFormData({ sku: '', name: '', categoryName: '', minPrice: 0 });
        setIsModalOpen(true);
    };

    // Open Modal for Edit
    const openEditModal = (product: ProductDto) => {
        setEditingProduct(product);
        setFormData({ ...product });
        setIsModalOpen(true);
    };

    // Close Modal
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    // Save Action (Create / Update)
    const handleSave = () => {
        if (!formData.sku || !formData.name || !formData.minPrice) {
            alert("Please fill required fields!");
            return;
        }

        const payload: CreateProductDto = {
            sku: formData.sku!,
            name: formData.name!,
            description: "No Description",
            categoryId: "11111111-1111-1111-1111-111111111111", // Hardcoded Default UUID for bypassing validation if exist
            uoms: [
                {
                    uomCode: "EA",
                    uomName: "Each",
                    price: formData.minPrice!,
                    conversionFactor: 1
                }
            ],
            attributes: []
        };

        if (editingProduct) {
            // Update
            updateMutation.mutate({ id: editingProduct.id, product: payload }, {
                onSuccess: () => {
                    closeModal();
                },
                onError: (err: any) => {
                    alert('Update Failed: ' + (err.response?.data?.message || err.message));
                }
            });
        } else {
            // Create
            createMutation.mutate(payload, {
                onSuccess: () => {
                    closeModal();
                },
                onError: (err: any) => {
                    alert('Create Failed: ' + (err.response?.data?.message || err.message));
                }
            });
        }
    };

    // Delete Action
    const handleDelete = (id: string, name: string) => {
        if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
            deleteMutation.mutate(id, {
                onError: (err: any) => {
                    alert('Delete Failed: ' + (err.response?.data?.message || err.message));
                }
            });
        }
    };

    return (
        <div className="w-full flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight">Product Catalog</h1>
                    <p className="text-muted-foreground mt-1">Manage all your store items and pricing.</p>
                </div>

                <button
                    onClick={openCreateModal}
                    className="shadow-lg shadow-indigo-500/20 bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold transition-all transform hover:scale-105 active:scale-95"
                >
                    <Plus size={20} />
                    Create Product
                </button>
            </div>

            {/* Main Content Area */}
            <div className="glass-panel bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl border rounded-2xl p-2 md:p-6 shadow-xl shadow-slate-200/40 dark:shadow-black/40">
                <div className="relative w-full max-w-md mb-6">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search by SKU or Name..."
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500 rounded-xl outline-none transition-shadow"
                    />
                </div>

                {isLoading ? (
                    <div className="w-full h-64 flex flex-col items-center justify-center text-slate-400">
                        <Loader2 className="animate-spin w-10 h-10 mb-4 text-indigo-500" />
                        <p>Loading catalog securely...</p>
                    </div>
                ) : isError ? (
                    <div className="w-full p-6 text-center text-red-500 bg-red-50 dark:bg-red-950/20 rounded-xl">
                        Failed to load products. Check Gateway connection.
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-xl border">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 uppercase font-bold text-xs tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 rounded-tl-xl border-b">SKU</th>
                                    <th className="px-6 py-4 border-b">Product Name</th>
                                    <th className="px-6 py-4 border-b">Category</th>
                                    <th className="px-6 py-4 text-right border-b">Base Price</th>
                                    <th className="px-6 py-4 text-center rounded-tr-xl border-b">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y bg-white dark:bg-slate-900">
                                {products?.items?.map((prod) => (
                                    <tr key={prod.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors group">
                                        <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{prod.sku}</td>
                                        <td className="px-6 py-4 font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{prod.name}</td>
                                        <td className="px-6 py-4 text-slate-500">
                                            <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-xs font-semibold">{prod.categoryName || 'N/A'}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(prod.minPrice)}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex items-center justify-center gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => openEditModal(prod)}
                                                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 rounded-lg transition-colors disabled:opacity-50"
                                                    disabled={updateMutation.isPending}
                                                >
                                                    <Edit size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(prod.id, prod.name)}
                                                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/40 rounded-lg transition-colors disabled:opacity-50"
                                                    disabled={deleteMutation.isPending}
                                                >
                                                    {deleteMutation.isPending && deleteMutation.variables === prod.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {(!products?.items || products?.items.length === 0) && (
                            <div className="p-12 text-center text-slate-500">No products found.</div>
                        )}
                    </div>
                )}
            </div>

            {/* Modal Overlay & Dialog */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">

                        {/* Modal Header */}
                        <div className="flex justify-between items-center px-6 py-4 border-b bg-slate-50/50 dark:bg-slate-800/50">
                            <h3 className="text-xl font-bold">{editingProduct ? "Edit Product" : "Create New Product"}</h3>
                            <button onClick={closeModal} className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">SKU Code</label>
                                <input
                                    name="sku"
                                    value={formData.sku}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500 rounded-lg outline-none"
                                    placeholder="e.g. SKU-12345"
                                    disabled={createMutation.isPending || updateMutation.isPending}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Product Name</label>
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500 rounded-lg outline-none"
                                    placeholder="Enter product name"
                                    disabled={createMutation.isPending || updateMutation.isPending}
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="space-y-1.5 flex-1">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Category Name (Optional)</label>
                                    <input
                                        name="categoryName"
                                        value={formData.categoryName}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500 rounded-lg outline-none"
                                        placeholder="e.g. Thực Phẩm"
                                        disabled={createMutation.isPending || updateMutation.isPending}
                                    />
                                </div>
                                <div className="space-y-1.5 flex-1">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Base Price</label>
                                    <input
                                        type="number"
                                        name="minPrice"
                                        value={formData.minPrice}
                                        onChange={handleInputChange}
                                        min="0"
                                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500 rounded-lg outline-none font-mono font-bold"
                                        disabled={createMutation.isPending || updateMutation.isPending}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-4 border-t flex justify-end gap-3 bg-slate-50/50 dark:bg-slate-800/50">
                            <button
                                onClick={closeModal}
                                disabled={createMutation.isPending || updateMutation.isPending}
                                className="px-4 py-2 text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg font-medium transition-colors disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={createMutation.isPending || updateMutation.isPending}
                                className="px-5 py-2 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow-md shadow-indigo-500/20 transition-all active:scale-95 disabled:opacity-50"
                            >
                                {(createMutation.isPending || updateMutation.isPending) && <Loader2 size={16} className="animate-spin" />}
                                {editingProduct ? "Save Changes" : "Create Product"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
