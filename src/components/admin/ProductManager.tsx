import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Search, Plus, Edit, Trash2, X, Upload, Save, Package, LayoutGrid, List } from "lucide-react";

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    stock_quantity: number;
    image_url: string;
    sizes: string[];
    colors: string[];
    images: string[];
}

const ProductManager = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({ sizes: [], colors: [], images: [] });
    const [mainImageFile, setMainImageFile] = useState<File | null>(null);
    const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

    // Fetch Products
    const fetchProducts = async () => {
        setIsLoading(true);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            toast.error("Error fetching products", { description: error.message });
        } else {
            setProducts((data as any[]) || []);
        }
        setIsLoading(false);
    };

    // Real-time Subscription
    useEffect(() => {
        fetchProducts();
        const channel = supabase
            .channel('public:products')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, fetchProducts)
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    // Form Handlers
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setCurrentProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleArrayInput = (e: React.ChangeEvent<HTMLInputElement>, field: 'sizes' | 'colors') => {
        const value = e.target.value;
        const arrayValues = value.split(',').map(item => item.trim()).filter(item => item !== '');
        setCurrentProduct(prev => ({ ...prev, [field]: arrayValues }));
    };

    const uploadFile = async (file: File): Promise<string | null> => {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage.from('product-images').upload(filePath, file);

        if (uploadError) {
            console.error("Upload error:", uploadError);
            return null;
        }

        const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);
        return data.publicUrl;
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUploading(true);

        try {
            // 1. Upload Main Image if changed
            let mainImageUrl = currentProduct.image_url;
            if (mainImageFile) {
                const url = await uploadFile(mainImageFile);
                if (url) mainImageUrl = url;
            }

            // 2. Upload Gallery Images
            let newGalleryUrls: string[] = [];
            if (galleryFiles.length > 0) {
                const uploadPromises = galleryFiles.map(file => uploadFile(file));
                const results = await Promise.all(uploadPromises);
                newGalleryUrls = results.filter((url): url is string => url !== null);
            }

            // Combine existing gallery images (if any) with new ones
            // Ensure we don't accept null/undefined
            const existingGallery = currentProduct.images || [];
            const finalGallery = [...existingGallery, ...newGalleryUrls];

            // If main image was just set but not in gallery, add it? Optional. 
            // Usually main image is separate or first item. We keep separate column 'image_url' for thumbnails.

            const productData = {
                name: currentProduct.name,
                description: currentProduct.description,
                category: currentProduct.category,
                image_url: mainImageUrl,
                images: finalGallery,
                price: Number(currentProduct.price),
                stock_quantity: Number(currentProduct.stock_quantity),
                sizes: currentProduct.sizes,
                colors: currentProduct.colors
            };

            if (currentProduct.id) {
                // Update
                const { error } = await supabase.from('products').update(productData).eq('id', currentProduct.id);
                if (error) throw error;
                toast.success("Product updated successfully");
            } else {
                // Insert
                const { error } = await supabase.from('products').insert([productData]);
                if (error) throw error;
                toast.success("Product created successfully");
            }

            setIsModalOpen(false);
            resetForm();
        } catch (error: any) {
            toast.error("Operation failed", { description: error.message });
        } finally {
            setIsUploading(false);
        }
    };

    const resetForm = () => {
        setCurrentProduct({ sizes: [], colors: [], images: [] });
        setMainImageFile(null);
        setGalleryFiles([]);
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) return;
        const { error } = await supabase.from('products').delete().eq('id', id);
        if (error) toast.error("Delete failed", { description: error.message });
        else toast.success("Product deleted");
    };

    const openEditModal = (product: Product) => {
        setCurrentProduct(product);
        setMainImageFile(null);
        setGalleryFiles([]); // Clear new uploads, keep existing in currentProduct.images
        setIsModalOpen(true);
    };

    const handleRestoreProducts = async () => {
        if (!confirm("This will add default products to the database. Continue?")) return;
        setIsLoading(true);

        const DEFAULT_PRODUCTS = [
            // Men
            { name: "100% Premium Cotton Hoodie", description: "Luxury cotton hoodie", price: 1200, category: "Men", stock_quantity: 50, image_url: "/images_zaki/hody-1.jpeg" },
            { name: "Padded Waterproof Jacket", description: "High-performance padded jacket", price: 4200, category: "Men", stock_quantity: 50, image_url: "/images_zaki/woterproof-1.jpeg" },
            { name: "Luxe Cotton Zip-Up", description: "Premium zip-up hoodie", price: 1450, category: "Men", stock_quantity: 50, image_url: "/images_zaki/hody-2.jpeg" },
            { name: "Urban Technical Windbreaker", description: "Lightweight windbreaker", price: 3800, category: "Men", stock_quantity: 50, image_url: "/images_zaki/woterproof-2.jpeg" },
            // Women
            { name: "Premium Cotton Shirt", description: "Elegant cotton shirt", price: 1550, category: "Women", stock_quantity: 50, image_url: "/images_zaki/shirts-2.jpeg" },
            { name: "Tailored Technical Pants", description: "Modern technical trousers", price: 2100, category: "Women", stock_quantity: 50, image_url: "/images_zaki/pants-1.jpeg" },
            { name: "Padded Winter Parka", description: "Warm winter parka", price: 4500, category: "Women", stock_quantity: 50, image_url: "/images_zaki/jaket-1.jpeg" },
            { name: "Sculpted Cotton Trench", description: "Classic trench coat", price: 3900, category: "Women", stock_quantity: 50, image_url: "/images_zaki/jaket-2.jpeg" },
            // Bags (Accessories)
            { name: "Artisan Leather Rucksack", description: "Handcrafted leather backpack", price: 3500, category: "Accessories", stock_quantity: 30, image_url: "/images_zaki/backpack-1.jpeg" },
            { name: "Seam-Sealed Waterproof Bag", description: "Waterproof commuter bag", price: 1950, category: "Accessories", stock_quantity: 30, image_url: "/images_zaki/backpack-2.jpeg" },
            { name: "Technical Commuter Pack", description: "Functional commuter pack", price: 2800, category: "Accessories", stock_quantity: 30, image_url: "/images_zaki/backpack-3.jpeg" },
            { name: "Premium Leather Urban Bag", description: "Stylish urban bag", price: 3200, category: "Accessories", stock_quantity: 30, image_url: "/images_zaki/backpack-4.jpeg" },
        ];

        try {
            const { error } = await supabase.from('products').insert(DEFAULT_PRODUCTS);
            if (error) throw error;
            toast.success("Default products restored successfully");
            fetchProducts();
        } catch (error: any) {
            toast.error("Failed to restore products", { description: error.message });
        } finally {
            setIsLoading(false);
        }
    };

    // ... existing filters and layout ...

    // Helper to remove an image from the *existing* gallery list in state
    const removeGalleryImage = (indexToRemove: number) => {
        const updatedImages = currentProduct.images?.filter((_, index) => index !== indexToRemove) || [];
        setCurrentProduct(prev => ({ ...prev, images: updatedImages }));
    };

    const filteredProducts = products.filter(p =>
        p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-8 font-inter">
            {/* Header Actions */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search inventory..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-[#111] border border-white/10 rounded-xl text-white focus:border-gold focus:outline-none transition-colors"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="flex bg-[#111] p-1 rounded-xl border border-white/10">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white/10 text-gold' : 'text-neutral-500 hover:text-white'}`}
                        >
                            <LayoutGrid size={20} />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white/10 text-gold' : 'text-neutral-500 hover:text-white'}`}
                        >
                            <List size={20} />
                        </button>
                    </div>

                    <button
                        onClick={() => { resetForm(); setIsModalOpen(true); }}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-gold text-black font-bold rounded-xl hover:bg-white transition-colors"
                    >
                        <Plus size={18} />
                        Add Product
                    </button>
                    <button
                        onClick={handleRestoreProducts}
                        className="px-4 py-3 bg-white/10 text-white text-xs font-bold rounded-xl hover:bg-white/20 transition-colors"
                        title="Restore Default Products"
                    >
                        Restock Defaults
                    </button>
                </div>
            </div>

            {/* Product Layout (Grid or List) */}
            {isLoading ? (
                <div className="flex items-center justify-center p-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold"></div>
                </div>
            ) : filteredProducts.length === 0 ? (
                <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-12 text-center text-neutral-500 flex flex-col items-center justify-center gap-4">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
                        <Package size={32} className="opacity-50" />
                    </div>
                    <p>No products found in database.</p>
                </div>
            ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="group bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-gold/30 transition-all hover:shadow-[0_10px_40px_-10px_rgba(255,215,0,0.1)] flex flex-col">
                            <div className="aspect-[4/3] bg-white/5 relative overflow-hidden">
                                {product.image_url ? (
                                    <img
                                        src={product.image_url}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-neutral-600">
                                        <Package size={32} />
                                    </div>
                                )}
                                <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
                                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wide rounded-full border bg-black/80 backdrop-blur ${product.stock_quantity < 5
                                        ? 'text-red-500 border-red-500/50'
                                        : 'text-green-500 border-green-500/50'}`}>
                                        {product.stock_quantity} Left
                                    </span>
                                </div>
                            </div>
                            <div className="p-4 flex-1 flex flex-col">
                                <p className="text-xs text-neutral-400 font-bold uppercase tracking-widest mb-1">{product.category}</p>
                                <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{product.name}</h3>
                                <p className="text-sm text-gold font-bold mb-2">{product.price} EGP</p>
                                <div className="flex gap-1 mb-4 flex-wrap">
                                    {product.sizes?.map(size => (
                                        <span key={size} className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-neutral-300">{size}</span>
                                    ))}
                                </div>

                                <div className="mt-auto flex gap-2 pt-4 border-t border-white/5">
                                    <button
                                        onClick={() => openEditModal(product)}
                                        className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors"
                                    >
                                        <Edit size={14} /> Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product.id, product.name)}
                                        className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-bold bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in duration-500">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 border-b border-white/5 text-neutral-400 text-[10px] uppercase tracking-widest font-bold">
                                <tr>
                                    <th className="px-6 py-4">Product</th>
                                    <th className="px-6 py-4">Category</th>
                                    <th className="px-6 py-4 text-right">Price</th>
                                    <th className="px-6 py-4 text-center">Stock</th>
                                    <th className="px-6 py-4 text-center">Variants</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredProducts.map((product) => (
                                    <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 bg-white/5">
                                                    {product.image_url ? (
                                                        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-neutral-600"><Package size={16} /></div>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-white">{product.name}</p>
                                                    <p className="text-xs text-neutral-500 truncate max-w-[200px]">{product.description}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-xs font-medium text-neutral-300 bg-white/2 rounded-lg inline-block my-4 mx-2 text-center border border-white/5">
                                            {product.category}
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-gold text-right">
                                            {product.price} EGP
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wide rounded-full border ${product.stock_quantity < 5
                                                ? 'bg-red-500/10 text-red-500 border-red-500/20'
                                                : 'bg-green-500/10 text-green-500 border-green-500/20'
                                                }`}>
                                                {product.stock_quantity} Units
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex flex-col gap-1 items-center">
                                                <span className="text-[10px] text-neutral-500">{product.sizes?.length || 0} Sizes</span>
                                                <span className="text-[10px] text-neutral-500">{product.colors?.length || 0} Colors</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => openEditModal(product)}
                                                    className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(product.id, product.name)}
                                                    className="p-2 text-crimson hover:bg-red-500/10 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={16} color="#DC143C" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-white/10 flex justify-between items-center sticky top-0 bg-[#111] z-10">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                {currentProduct.id ? <Edit size={20} className="text-gold" /> : <Plus size={20} className="text-gold" />}
                                {currentProduct.id ? 'Edit Product' : 'Add New Product'}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-neutral-500 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSave} className="p-6 space-y-6">
                            {/* Images Section */}
                            <div className="space-y-4">
                                <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Product Images</label>

                                {/* Main Image Upload */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="col-span-1">
                                        <p className="text-[10px] text-neutral-500 mb-2 uppercase font-bold">Main Thumbnail</p>
                                        <div className="relative aspect-square bg-black border border-white/10 border-dashed rounded-xl overflow-hidden hover:border-gold transition-colors group">
                                            {currentProduct.image_url ? (
                                                <>
                                                    <img src={currentProduct.image_url} alt="Main" className="w-full h-full object-cover" />
                                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                        <Upload className="text-white" size={24} />
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center text-neutral-500 gap-2">
                                                    <Upload size={24} />
                                                    <span className="text-xs">Upload Main</span>
                                                </div>
                                            )}
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        setMainImageFile(file);
                                                        // Preview
                                                        const objectUrl = URL.createObjectURL(file);
                                                        setCurrentProduct(prev => ({ ...prev, image_url: objectUrl }));
                                                    }
                                                }}
                                                className="absolute inset-0 opacity-0 cursor-pointer"
                                            />
                                        </div>
                                    </div>

                                    {/* Gallery Upload */}
                                    <div className="col-span-2">
                                        <p className="text-[10px] text-neutral-500 mb-2 uppercase font-bold">Gallery ({currentProduct.images?.length || 0} images)</p>
                                        <div className="grid grid-cols-4 gap-2">
                                            {/* Existing/Preview Images */}
                                            {currentProduct.images?.map((img, idx) => (
                                                <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-white/10 bg-white/5 group">
                                                    <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeGalleryImage(idx)}
                                                        className="absolute top-1 right-1 bg-red-500 p-1 rounded full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <X size={12} />
                                                    </button>
                                                </div>
                                            ))}

                                            {/* Upload Button for Gallery */}
                                            <div className="aspect-square bg-black border border-white/10 border-dashed rounded-lg flex flex-col items-center justify-center text-neutral-500 hover:text-gold hover:border-gold transition-colors relative cursor-pointer">
                                                <Plus size={20} />
                                                <span className="text-[10px] mt-1">Add Image</span>
                                                <input
                                                    type="file"
                                                    multiple
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        const files = Array.from(e.target.files || []);
                                                        if (files.length > 0) {
                                                            setGalleryFiles(prev => [...prev, ...files]);
                                                            // Add to preview immediately
                                                            const newUrls = files.map(f => URL.createObjectURL(f));
                                                            setCurrentProduct(prev => ({
                                                                ...prev,
                                                                images: [...(prev.images || []), ...newUrls]
                                                            }));
                                                        }
                                                    }}
                                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Product Name</label>
                                    <input
                                        name="name"
                                        value={currentProduct.name || ''}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none"
                                        placeholder="e.g. Luxury Silk Scarf"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Category</label>
                                    <select
                                        name="category"
                                        value={currentProduct.category || ''}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none appearance-none"
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Men">Men</option>
                                        <option value="Women">Women</option>
                                        <option value="Accessories">Accessories</option>
                                        <option value="Perfumes">Perfumes</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Description</label>
                                <textarea
                                    name="description"
                                    value={currentProduct.description || ''}
                                    onChange={handleInputChange}
                                    rows={3}
                                    className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none resize-none"
                                    placeholder="Detailed product description..."
                                />
                            </div>

                            {/* Sizes and Colors */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Sizes (Comma Separated)</label>
                                    <input
                                        type="text"
                                        value={currentProduct.sizes?.join(', ') || ''}
                                        onChange={(e) => handleArrayInput(e, 'sizes')}
                                        className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none"
                                        placeholder="e.g. S, M, L, XL"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Colors (Comma Separated)</label>
                                    <input
                                        type="text"
                                        value={currentProduct.colors?.join(', ') || ''}
                                        onChange={(e) => handleArrayInput(e, 'colors')}
                                        className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none"
                                        placeholder="e.g. Red, Blue, Black"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Price (EGP)</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={currentProduct.price || ''}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Stock Quantity</label>
                                    <input
                                        type="number"
                                        name="stock_quantity"
                                        value={currentProduct.stock_quantity || ''}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none"
                                    />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/10 flex justify-end gap-4">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-6 py-3 text-sm font-bold text-neutral-400 hover:text-white transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isUploading}
                                    className="px-8 py-3 bg-gold text-black font-bold rounded-xl hover:bg-white transition-colors flex items-center gap-2 disabled:opacity-50"
                                >
                                    {isUploading ? "Uploading..." : <><Save size={18} /> Save Product</>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductManager;
