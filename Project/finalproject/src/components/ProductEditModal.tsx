// src/components/ProductEditModal.tsx (หรือ pages/)
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../store';
import { updateProduct, type Product } from '../store/productSlice';
import ImageUploader from './ImageUploader';

export default function ProductEditModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const [name, setName] = useState(product.name);
  const [brand, setBrand] = useState(product.brand ?? '');
  const [price, setPrice] = useState<number>(Number(product.price || 0));
  const [stock, setStock] = useState<number>(product.stock ?? 0);
  const [imageUrl, setImageUrl] = useState(product.image_url ?? '');
  const [desc, setDesc] = useState(product.description ?? '');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await dispatch(
        updateProduct({
          ...product,
          name,
          brand: brand || null,
          price,
          stock,
          image_url: imageUrl || null, // ← อัปเดตรูปใหม่ที่เลือก/อัปโหลด
          description: desc || null,
        })
      ).unwrap();
      // ✅ โชว์ “บันทึกสำเร็จ” แล้วค่อยปิด modal
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1000);
    } catch (err) {
      console.error(err);
      alert('บันทึกการแก้ไขไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      {/* overlay เบลอนิด ๆ */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" />

      {/* modal card */}
      <div className="relative w-full max-w-xl mx-4 rounded-2xl bg-white shadow-2xl ring-1 ring-blue-100 overflow-hidden
                    animate-[fadeIn_.18s_ease-out]">
        {/* header gradient */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4 text-white">
          <h2 className="text-lg sm:text-xl font-semibold tracking-wide">แก้ไขสินค้า</h2>
        </div>

        {/* close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 rounded-full bg-white/90 hover:bg-white p-1.5 shadow ring-1 ring-black/5
                   text-blue-700 hover:text-blue-900 transition"
          aria-label="ปิด"
          title="ปิด"
        >
          ✕
        </button>

        {/* body */}
        <form onSubmit={handleSave} className="p-6 space-y-5 relative">
          {success && (
            <div className="absolute -top-14 left-0 right-0 flex justify-center z-20">
              <div className="flex items-center gap-3 bg-gradient-to-r from-green-400/90 to-green-500/90 
                    text-white font-medium text-lg px-6 py-3 rounded-xl shadow-lg ring-1 ring-green-200
                    animate-[fadeIn_.3s_ease-out]">
                <span className="text-2xl">✅</span>
                <span>บันทึกข้อมูลสำเร็จ!</span>
              </div>
            </div>
          )}

          {/* ชื่อสินค้า */}
          <div>
            <label className="block text-sm font-medium text-blue-900 mb-1">ชื่อสินค้า</label>
            <input
              className="w-full rounded-lg border border-blue-200 px-3 py-2 bg-white/70 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* แบรนด์ / ราคา */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-blue-900 mb-1">แบรนด์</label>
              <input
                className="w-full rounded-lg border border-blue-200 px-3 py-2 bg-white/70 shadow-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blue-900 mb-1">ราคา (THB)</label>
              <input
                type="number"
                min={0}
                className="w-full rounded-lg border border-blue-200 px-3 py-2 bg-white/70 shadow-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                required
              />
            </div>
          </div>

          {/* สต็อก / อัปโหลดรูป */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-blue-900 mb-1">สต็อก</label>
              <input
                type="number"
                min={0}
                className="w-full rounded-lg border border-blue-200 px-3 py-2 bg-white/70 shadow-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
              />
            </div>
            <div className="sm:pt-6">
              {/* ใช้ตัวอัปโหลดแบบของมึง */}
              <ImageUploader
                label="รูปภาพสินค้า"
                initialUrl={imageUrl || undefined}
                onUploaded={(url) => setImageUrl(url)}
              />
            </div>
          </div>

          {/* คำอธิบาย */}
          <div>
            <label className="block text-sm font-medium text-blue-900 mb-1">คำอธิบาย</label>
            <textarea
              rows={3}
              className="w-full rounded-lg border border-blue-200 px-3 py-2 bg-white/70 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>

          {/* actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200
                       transition shadow-sm"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-lg text-white bg-gradient-to-r from-blue-600 to-blue-700
                       hover:from-blue-700 hover:to-blue-800 shadow-md disabled:opacity-60 transition"
            >
              {loading ? 'กำลังบันทึก...' : 'บันทึกการแก้ไข'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

}