import { useState } from 'react';
import ImageUploader from './ImageUploader';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../store';
import { fetchProducts } from '../store/productSlice';

export default function ProductCreateModal({ onClose }: { onClose: () => void }) {
  const dispatch = useDispatch<AppDispatch>();
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [desc, setDesc] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const BASE_URL = import.meta.env.VITE_API_BASE ?? 'http://localhost:3000';
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [stock, setStock] = useState<number>(0);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name,
        brand,
        price,
        stock,
        size: null,
        image_url: imageUrl,
        description: desc,
      };

      await axios.post(`${BASE_URL}/products`, payload);
      await dispatch(fetchProducts());

      // โชว์ข้อความก่อนปิด modal
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose(); // ปิดหลังขึ้นข้อความ 2 วิ
      }, 1000);

    } catch (err) {
      console.error(err);
      alert('เพิ่มสินค้าไม่สำเร็จ');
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
    {/* overlay */}
    <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />

    {/* modal card — ย่อขนาดลงจาก max-w-xl → max-w-md */}
    <div className="relative w-full max-w-md mx-3 rounded-xl bg-white shadow-2xl ring-1 ring-blue-100">

      {/* Header */}
      <div className="relative bg-gradient-to-r from-blue-600 to-blue-500 text-white 
                      rounded-t-xl px-4 py-3 flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-semibold">เพิ่มสินค้าใหม่</h2>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center
                     h-7 w-7 rounded-full bg-white/90 text-blue-700 hover:text-blue-900
                     shadow-sm ring-1 ring-black/5 transition"
          aria-label="ปิด"
          title="ปิด"
        >
          ✕
        </button>
      </div>

      {/* แถบแจ้งเตือน */}
      {success && (
        <div className="px-4 pt-3">
          <div className="flex items-center gap-2 bg-green-500/90 text-white text-sm 
                          px-4 py-2 rounded-lg shadow ring-1 ring-green-200">
            ✅ เพิ่มสินค้าสำเร็จ!
          </div>
        </div>
      )}

      {/* body */}
      <form onSubmit={handleSubmit} className="p-4 space-y-3 text-sm">
        {/* ชื่อสินค้า */}
        <div>
          <label className="block text-xs font-medium text-blue-900 mb-1">ชื่อสินค้า</label>
          <input
            className="w-full rounded-md border border-blue-200 px-2 py-1.5 bg-white/70 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* แบรนด์ / ราคา / สต็อก */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <div>
            <label className="block text-xs font-medium text-blue-900 mb-1">แบรนด์</label>
            <input
              className="w-full rounded-md border border-blue-200 px-2 py-1.5 bg-white/70 text-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-blue-900 mb-1">ราคา (THB)</label>
            <input
              type="number"
              min={0}
              className="w-full rounded-md border border-blue-200 px-2 py-1.5 bg-white/70 text-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-blue-900 mb-1">สต็อก</label>
            <input
              type="number"
              min={0}
              className="w-full rounded-md border border-blue-200 px-2 py-1.5 bg-white/70 text-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
              value={stock}
              onChange={(e) => setStock(Number(e.target.value))}
              required
            />
          </div>
        </div>

        {/* คำอธิบาย */}
        <div>
          <label className="block text-xs font-medium text-blue-900 mb-1">คำอธิบาย</label>
          <textarea
            rows={2}
            className="w-full rounded-md border border-blue-200 px-2 py-1.5 bg-white/70 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>

        {/* อัปโหลดรูป */}
        <div>
          <label className="block text-xs font-medium text-blue-900 mb-1">รูปภาพสินค้า</label>
          <div className="rounded-md border border-blue-100 p-2 bg-blue-50/40">
            <ImageUploader onUploaded={(url) => setImageUrl(url)} size="xs" />
            {imageUrl && (
              <p className="text-xs text-green-700 mt-1">
                 อัปโหลดแล้ว: <span className="underline break-all">{imageUrl}</span>
              </p>
            )}
          </div>
        </div>

        {/* ปุ่ม */}
        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-md bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200
                       text-sm transition shadow-sm"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-3 py-1.5 rounded-md text-white text-sm bg-gradient-to-r from-blue-600 to-blue-700
                       hover:from-blue-700 hover:to-blue-800 shadow-md disabled:opacity-60 transition"
          >
            {loading ? 'กำลังบันทึก...' : 'บันทึกสินค้า'}
          </button>
        </div>
      </form>
    </div>
  </div>
);

}