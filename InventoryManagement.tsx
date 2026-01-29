
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storageService';
import { Inventory } from '../types';
import { PackagePlus, Trash2 } from 'lucide-react';

const InventoryManagement: React.FC = () => {
  const [items, setItems] = useState<Inventory[]>([]);
  const [filter, setFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    item_name: '',
    item_category: 'Kamera',
    item_quantity: 1,
    item_condition: 'Baru'
  });

  useEffect(() => {
    setItems(storage.getInventory());
  }, []);

  const categories = ['all', 'Kamera', 'Lensa', 'Pencahayaan', 'Aksesori', 'Lain-lain'];

  const filteredItems = filter === 'all' ? items : items.filter(i => i.item_category === filter);

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: Inventory = { ...formData, id: crypto.randomUUID() };
    const updated = [...items, newItem];
    setItems(updated);
    storage.saveInventory(updated);
    setIsModalOpen(false);
    setFormData({ item_name: '', item_category: 'Kamera', item_quantity: 1, item_condition: 'Baru' });
  };

  const deleteItem = (id: string) => {
    if (window.confirm('Padam item ini?')) {
      setItems(prevItems => {
        const updated = prevItems.filter(i => i.id !== id);
        storage.saveInventory(updated);
        return updated;
      });
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Pengurusan Inventori</h2>
          <p className="text-gray-400">Urus peralatan dan barang syarikat</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 rounded-xl text-white font-black text-sm uppercase flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-indigo-500/30"
        >
          <PackagePlus className="w-5 h-5" /> Tambah Item
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {categories.map(c => (
          <button 
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
              filter === c ? 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30' : 'bg-[#1a1a2e] text-gray-400 border-transparent hover:text-white'
            }`}
          >
            {c === 'all' ? 'Semua' : c}
          </button>
        ))}
      </div>

      <div className="card-dark rounded-2xl overflow-hidden shadow-2xl border border-[#2a2a4a]">
        <table className="w-full text-left">
          <thead className="bg-[#1a1a2e] border-b border-[#2a2a4a]">
            <tr>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Nama Item</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Kategori</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Kuantiti</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Keadaan</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Tindakan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2a2a4a]">
            {filteredItems.length === 0 ? (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-500 italic">Tiada item dijumpai.</td></tr>
            ) : (
              filteredItems.map(item => (
                <tr key={item.id} className="hover:bg-[#1a1a2e]/50 transition-colors group">
                  <td className="px-6 py-4 text-white font-bold">{item.item_name}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-md text-[10px] font-black uppercase border border-indigo-500/20">
                      {item.item_category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400 font-bold">{item.item_quantity}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase border ${
                      item.item_condition === 'Baru' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                      item.item_condition === 'Baik' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {item.item_condition}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => deleteItem(item.id)} 
                      className="p-2 text-red-500/60 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-lg card-dark rounded-2xl p-8 animate-in zoom-in-95 border border-[#2a2a4a]">
            <h3 className="text-xl font-black text-white mb-6 uppercase tracking-tight">Tambah Item Inventori</h3>
            <form onSubmit={addItem} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-gray-500 mb-2 uppercase tracking-widest">Nama Item</label>
                <input 
                  type="text" 
                  value={formData.item_name}
                  onChange={(e) => setFormData({...formData, item_name: e.target.value})}
                  required 
                  className="w-full px-4 py-3 rounded-xl input-dark font-medium" 
                  placeholder="cth: Sony A7IV"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-gray-500 mb-2 uppercase tracking-widest">Kategori</label>
                  <select 
                    value={formData.item_category}
                    onChange={(e) => setFormData({...formData, item_category: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl input-dark font-bold text-sm"
                  >
                    <option>Kamera</option>
                    <option>Lensa</option>
                    <option>Pencahayaan</option>
                    <option>Aksesori</option>
                    <option>Lain-lain</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 mb-2 uppercase tracking-widest">Kuantiti</label>
                  <input 
                    type="number" 
                    value={formData.item_quantity}
                    onChange={(e) => setFormData({...formData, item_quantity: parseInt(e.target.value)})}
                    required 
                    min="1"
                    className="w-full px-4 py-3 rounded-xl input-dark font-black" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-black text-gray-500 mb-2 uppercase tracking-widest">Keadaan</label>
                <select 
                  value={formData.item_condition}
                  onChange={(e) => setFormData({...formData, item_condition: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl input-dark font-bold text-sm"
                >
                  <option>Baru</option>
                  <option>Baik</option>
                  <option>Sederhana</option>
                  <option>Perlu Baiki</option>
                </select>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl bg-[#2a2a4a] text-gray-300 font-black uppercase text-xs tracking-widest">Batal</button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black uppercase text-xs tracking-widest">Simpan Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryManagement;
