import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../store";
import {
  fetchProducts,
  deleteProduct,
  selectProducts,
  selectProductsLoading,
  selectProductsError,
} from "../store/productSlice";
import type { Product } from "../store/productSlice";
import ProductCreateModal from "./ProductCreateModal";
import ProductEditModal from "./ProductEditModal";

const fmtTHB = new Intl.NumberFormat("th-TH", {
  style: "currency",
  currency: "THB",
});

export default function ProductList() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector(selectProducts);
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);

  const [q, setQ] = useState("");
  const [openCreate, setOpenCreate] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string>("ทั้งหมด");

  //  Toast ลบสำเร็จ
  const [successDelete, setSuccessDelete] = useState<string | null>(null);

  // ---------- ตรวจว่าล็อกอินหรือยัง ----------
  const [user, setUser] = useState<any>(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });
  const isLoggedIn = !!user; 

  useEffect(() => {
    const onStorage = () => {
      try {
        setUser(JSON.parse(localStorage.getItem("user") || "null"));
      } catch {
        setUser(null);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const guardOr = (fn: () => void) => {
    if (!isLoggedIn) return alert("⚠ กรุณาเข้าสู่ระบบก่อน");
    fn();
  };

  const handleDelete = async (id: number, name: string) => {
    if (!isLoggedIn) return alert("⚠ กรุณาเข้าสู่ระบบก่อน");
    if (!confirm(`แน่ใจว่าจะลบ "${name}" ?`)) return;
    try {
      await dispatch(deleteProduct(id)).unwrap();
      setSuccessDelete(`ลบ “${name}” สำเร็จ!`);
      setTimeout(() => setSuccessDelete(null), 2000);
    } catch (e) {
      alert("ลบสินค้าไม่สำเร็จ");
      console.error(e);
    }
  };

  // 🔹 สร้างรายการแบรนด์แบบไม่เอา null
  const brands = useMemo(() => {
    const onlyStrings = (items ?? [])
      .map((i) => i.brand)
      .filter((b): b is string => !!b);
    return ["ทั้งหมด", ...Array.from(new Set(onlyStrings))];
  }, [items]);

  // 🔹 โหลดสินค้า + ค้นหา
  const debouncedQ = useMemo(() => q, [q]);
  useEffect(() => {
    const t = setTimeout(() => {
      dispatch(fetchProducts(debouncedQ || undefined));
    }, 300);
    return () => clearTimeout(t);
  }, [dispatch, debouncedQ]);

  // 🔹 กรองตามแบรนด์
  const filteredItems =
    selectedBrand === "ทั้งหมด"
      ? items
      : (items ?? []).filter(
          (p) => (p.brand ?? "").toLowerCase() === selectedBrand.toLowerCase()
        );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* ✅ Toast ลบสำเร็จ */}
      {successDelete && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50">
          <div
            className="flex items-center gap-3 bg-gradient-to-r from-red-500 to-red-600 
                    text-white font-medium text-lg px-6 py-3 rounded-xl shadow-lg ring-1 ring-red-300"
          >
            <span className="text-2xl">🗑️</span>
            <span>{successDelete}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between max-w-7xl mx-auto px-4 mb-6 pt-8 gap-4">
        {/* ส่วนซ้าย: โลโก้ + ชื่อหัวข้อ */}
        <div className="flex items-center gap-5">
          <img
            src="/image/shopping-bag.png"
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-3xl font-bold text-blue-800 tracking-tight">
            สินค้าทั้งหมด
          </h1>
        </div>

        {/* ปุ่มด้านขวา */}
        <button
          onClick={() => guardOr(() => setOpenCreate(true))}
          disabled={!isLoggedIn}
          className={
            `bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 
       text-white font-medium px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition-all` +
            (!isLoggedIn ? " opacity-50 cursor-not-allowed" : "")
          }
          title={isLoggedIn ? "เพิ่มสินค้าใหม่" : "กรุณาเข้าสู่ระบบก่อน"}
        >
          + เพิ่มสินค้า
        </button>
      </div>

      {/* Search & Filter */}
      <div className="max-w-7xl mx-auto px-4 mb-6 flex flex-col sm:flex-row gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="🔍 ค้นหา (เช่น Nike, Air)"
          className="border border-blue-200 rounded-lg px-4 py-2 flex-1 bg-white/80 shadow-sm 
                     focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all"
        />
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="border border-blue-200 rounded-lg px-4 py-2 bg-white/80 shadow-sm 
                     focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all"
        >
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* เตือนถ้าไม่ได้ล็อกอิน */}
      {!isLoggedIn && (
        <div className="max-w-7xl mx-auto px-4 mb-4">
          <div className="text-center text-red-600 bg-red-50 border border-red-200 px-4 py-2 rounded-lg">
            ⚠ กรุณาเข้าสู่ระบบก่อนจึงจะสามารถเพิ่ม/แก้ไข/ลบสินค้าได้
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="text-red-600 bg-red-50 border border-red-200 px-4 py-2 rounded-lg mb-4 max-w-7xl mx-auto">
          ❌ Error: {error}
        </div>
      )}

      {/* Product List */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        {loading && (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl bg-blue-100/30 h-64 animate-pulse"
              />
            ))}
          </div>
        )}
        {/* ไม่พบสินค้า*/}
        {!loading && !error && (filteredItems?.length ?? 0) === 0 && (
          <div className="text-gray-500 text-center py-10">
            ไม่พบสินค้า{q ? ` ที่ตรงกับ “${q}”` : ""}{" "}
            {selectedBrand !== "ทั้งหมด" && `ในแบรนด์ ${selectedBrand}`}
          </div>
        )}
        {/* แสดงสินค้า */}
        {!loading && !error && (filteredItems?.length ?? 0) > 0 && (
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
            {filteredItems!.map((p) => (
              <div
                key={p.id}
                className="relative rounded-2xl border border-blue-100 bg-white p-4 shadow-sm 
                           hover:shadow-lg transition-all group"
              >
                {/* ปุ่มแก้ไข/ลบ — ซ่อน/ปิดหากยังไม่ล็อกอิน */}
                {isLoggedIn && (
                  <div className="absolute right-3 top-3 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => setEditing(p)}
                      className="rounded-md px-2 py-1 text-xs bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                      title="แก้ไขสินค้า"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(p.id, p.name)}
                      className="rounded-md px-2 py-1 text-xs bg-red-600 text-white hover:bg-red-700 shadow-sm"
                      title="ลบสินค้า"
                    >
                      🗑
                    </button>
                  </div>
                )}

                {/* รูป */}
                {p.image_url ? (
                  <img
                    src={p.image_url}
                    alt={p.name}
                    className="w-full aspect-[16/9] object-cover rounded-xl mb-3 transition-transform duration-300 group-hover:scale-105  "
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full aspect-[16/9] rounded-xl mb-3 bg-gray-100 grid place-items-center text-gray-500">
                    ไม่มีรูปภาพ
                  </div>
                )}

                {/* ข้อมูลสินค้า */}
                <div className="font-semibold text-lg text-blue-900">
                  {p.name}
                </div>
                <div className="text-sm text-blue-500">{p.brand ?? "-"}</div>
                <div className="mt-3 font-bold text-blue-700">
                  {fmtTHB.format(Number(p.price || 0))}
                </div>

                {/* สต็อก */}
                <div
                  className={`mt-2 text-sm font-medium ${
                    p.stock === 0
                      ? "text-red-600"
                      : p.stock < 5
                      ? "text-orange-500"
                      : "text-green-600"
                  }`}
                >
                  สต็อก: {p.stock} ชิ้น
                </div>

                {p.description && (
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                    {p.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal เพิ่มสินค้า */}
      {openCreate && isLoggedIn && (
        <ProductCreateModal onClose={() => setOpenCreate(false)} />
      )}

      {/* Modal แก้ไขสินค้า */}
      {editing && isLoggedIn && (
        <ProductEditModal product={editing} onClose={() => setEditing(null)} />
      )}
    </div>
  );
}
