import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Save, Loader2, Plus, Trash2, MapPin, Truck } from "lucide-react";

interface SiteSettings {
    id: string;
    site_name: string;
    support_email: string;
    currency: string;
    free_shipping_threshold: number;
}

interface ShippingZone {
    id: string;
    zone_name: string;
    shipping_fee: number;
}

const SettingsManager = () => {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [zones, setZones] = useState<ShippingZone[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [newZoneName, setNewZoneName] = useState("");
    const [newZoneFee, setNewZoneFee] = useState("");

    const fetchSettings = async () => {
        setIsLoading(true);
        // Fetch General Settings
        const { data: settingsData, error: settingsError } = await supabase
            .from('site_settings' as any)
            .select('*')
            .single();

        if (settingsError && settingsError.code !== 'PGRST116') {
            // ignore
        } else if (settingsData) {
            setSettings(settingsData);
        }

        // Fetch Shipping Zones
        const { data: zonesData, error: zonesError } = await supabase
            .from('shipping_zones' as any)
            .select('*')
            .order('shipping_fee', { ascending: true });

        if (zonesData) setZones(zonesData);

        setIsLoading(false);
    };

    useEffect(() => {
        fetchSettings();
    }, []);

    const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!settings) return;
        setSettings({ ...settings, [e.target.name]: e.target.value });
    };

    const handleSaveSettings = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!settings) return;
        setIsSaving(true);

        const { error } = await supabase
            .from('site_settings' as any)
            .upsert(settings);

        if (error) {
            toast.error("Failed to save settings", { description: error.message });
        } else {
            toast.success("Settings saved successfully");
        }
        setIsSaving(false);
    };

    const handleAddZone = async () => {
        if (!newZoneName || !newZoneFee) return;

        const { error } = await supabase
            .from('shipping_zones' as any)
            .insert([{ zone_name: newZoneName, shipping_fee: Number(newZoneFee) }]);

        if (error) {
            toast.error("Failed to add zone", { description: error.message });
        } else {
            toast.success("Shipping zone added");
            setNewZoneName("");
            setNewZoneFee("");
            fetchSettings();
        }
    };

    const handleDeleteZone = async (id: string) => {
        const { error } = await supabase
            .from('shipping_zones' as any)
            .delete()
            .eq('id', id);

        if (error) {
            toast.error("Failed to delete zone");
        } else {
            setZones(zones.filter(z => z.id !== id));
            toast.success("Zone deleted");
        }
    };

    if (isLoading) {
        return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-gold" /></div>;
    }

    return (
        <div className="max-w-5xl mx-auto font-inter space-y-8">
            {/* General Settings */}
            <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gold/10 rounded-lg text-gold"><Save size={20} /></div>
                    <h2 className="text-xl font-bold text-white">General Configuration</h2>
                </div>

                <form onSubmit={handleSaveSettings} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Site Name</label>
                            <input
                                name="site_name"
                                value={settings?.site_name || ''}
                                onChange={handleSettingsChange}
                                className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Support Email</label>
                            <input
                                name="support_email"
                                value={settings?.support_email || ''}
                                onChange={handleSettingsChange}
                                className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Currency</label>
                            <input
                                name="currency"
                                value={settings?.currency || ''}
                                onChange={handleSettingsChange}
                                className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Free Shipping Threshold</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    name="free_shipping_threshold"
                                    value={settings?.free_shipping_threshold || ''}
                                    onChange={handleSettingsChange}
                                    className="w-full bg-black border border-white/10 p-3 pl-12 rounded-xl text-white focus:border-gold outline-none"
                                />
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 text-xs font-bold">EGP</span>
                            </div>
                            <p className="text-[10px] text-neutral-500">Orders above this amount will have free shipping.</p>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex justify-end">
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="px-8 py-3 bg-gold text-black font-bold rounded-xl hover:bg-white transition-colors flex items-center gap-2"
                        >
                            {isSaving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                            Save Configuration
                        </button>
                    </div>
                </form>
            </div>

            {/* Shipping Zones */}
            <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><MapPin size={20} /></div>
                    <h2 className="text-xl font-bold text-white">Shipping Zones</h2>
                </div>

                <div className="space-y-6">
                    {/* Add New Zone */}
                    <div className="flex flex-col md:flex-row gap-4 items-end bg-white/5 p-4 rounded-xl border border-white/5">
                        <div className="space-y-2 flex-1 w-full">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Region Name</label>
                            <input
                                placeholder="e.g. Cairo & Giza"
                                value={newZoneName}
                                onChange={(e) => setNewZoneName(e.target.value)}
                                className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none"
                            />
                        </div>
                        <div className="space-y-2 w-full md:w-48">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide">Shipping Fee</label>
                            <input
                                type="number"
                                placeholder="50"
                                value={newZoneFee}
                                onChange={(e) => setNewZoneFee(e.target.value)}
                                className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-gold outline-none"
                            />
                        </div>
                        <button
                            onClick={handleAddZone}
                            className="w-full md:w-auto px-6 py-3 bg-white/10 hover:bg-gold hover:text-black text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                        >
                            <Plus size={18} /> Add
                        </button>
                    </div>

                    {/* Zones List */}
                    <div className="space-y-2">
                        {zones.map((zone) => (
                            <div key={zone.id} className="flex items-center justify-between p-4 bg-[#111] border border-white/10 rounded-xl hover:border-gold/30 transition-colors group">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 rounded-full bg-white/5 text-neutral-400"><Truck size={16} /></div>
                                    <div>
                                        <p className="font-bold text-white">{zone.zone_name}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className="font-mono text-gold font-bold">{zone.shipping_fee} EGP</span>
                                    <button
                                        onClick={() => handleDeleteZone(zone.id)}
                                        className="p-2 text-neutral-600 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {zones.length === 0 && (
                            <p className="text-center text-neutral-500 py-8 text-sm">No shipping zones configured.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsManager;
