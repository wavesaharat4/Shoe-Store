import { useState, useMemo } from 'react';
import axios from 'axios';

type Size = 'xs' | 'sm' | 'md';
const sizeMap: Record<Size, string> = {
  xs: 'w-16 h-16',   // 64x64
  sm: 'w-24 h-24',   // 96x96
  md: 'w-32 h-32',   // 128x128 (เดิม ๆ)
};

interface Props {
  label?: string;
  onUploaded: (url: string) => void;
  initialUrl?: string;
  size?: Size;                 // เพิ่มตัวเลือกขนาด
  compact?: boolean;           // ลดช่องไฟ/ระยะ padding
}

export default function ImageUploader({
  label = 'อัปโหลดรูปภาพ',
  onUploaded,
  initialUrl,
  size = 'xs',
  compact = true,
}: Props) {
  //เก็บไฟล์ภาพที่ผู้ใช้เลือก
  const [file, setFile] = useState<File | null>(null);
  //เก็บURLไฟล์ภาพ
  const [preview, setPreview] = useState<string | null>(initialUrl ?? null);
  const [loading, setLoading] = useState(false);

  const BASE_URL = import.meta.env.VITE_API_BASE ?? 'http://localhost:3000';

  const boxClass = useMemo(
    () => `${sizeMap[size]} max-w-full rounded-lg border border-blue-200 shadow-sm`,
    [size]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    //เก็ลไฟล์
    setFile(f);
    setPreview(f ? URL.createObjectURL(f) : initialUrl ?? null);
  };

  const handleUpload = async () => {
    if (!file) return alert('ยังไม่ได้เลือกรูปภาพ');
    const form = new FormData();
    form.append('file', file);
    try {
      setLoading(true);
      const res = await axios.post(`${BASE_URL}/upload`, form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onUploaded(res.data.url);
      setPreview(res.data.url);
      alert('✅ อัปโหลดสำเร็จ!');
    } catch (e) {
      console.error(e);
      alert('❌ อัปโหลดไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={compact ? 'space-y-2' : 'space-y-3'}>
      {label && <label className="block text-xs font-medium text-blue-800">{label}</label>}

      <div className={`flex ${compact ? 'gap-2' : 'gap-3'} items-center flex-wrap`}>
        {/* ปุ่ม/เลือกไฟล์ */}
        <input
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="block text-xs text-gray-600
                     file:mr-2 file:py-1.5 file:px-3
                     file:rounded-full file:border-0
                     file:text-xs file:font-semibold
                     file:bg-blue-50 file:text-blue-700
                     hover:file:bg-blue-100 transition"
        />

        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-xs
                     hover:bg-blue-700 disabled:opacity-50 transition"
        >
          {loading ? '⏳ กำลังอัปโหลด...' : ' อัปโหลด'}
        </button>

        {/* พรีวิว*/}
        {preview && (
          <div className="ml-auto">
            <div className={`${boxClass} overflow-hidden`}>
              <img
                src={preview}
                alt="preview"
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}