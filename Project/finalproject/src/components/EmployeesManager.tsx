import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

interface Employee {
  id?: number;
  full_name: string;
  email?: string;
  phone?: string;
  salary?: number;
  hire_date?: string;
  username: string;
  password: string;
  role: "admin" | "employee";
}

const EmployeesManager: React.FC = () => {
  const BASE_URL = import.meta.env.VITE_API_BASE ?? "http://localhost:3000";
  const [items, setItems] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [form, setForm] = useState<Employee>({
    full_name: "",
    email: "",
    phone: "",
    salary: undefined,
    hire_date: "",
    username: "",
    password: "",
    role: "employee",
  });

  // โหลดข้อมูลจาก DB
  const load = async () => {
    setLoading(true);
    const res = await axios.get<Employee[]>(`${BASE_URL}/employees`);
    setItems(res.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "salary" ? (value === "" ? undefined : Number(value)) : value,
    }));
  };
 
  //save 
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.id) await axios.put(`${BASE_URL}/employees/${form.id}`, form);
    else await axios.post(`${BASE_URL}/employees`, form);
    resetForm();
    await load();
  };
 
  //แก้ไขเปิดฟอร์มใหม่รับค่าemp
  const edit = (emp: Employee) => setForm(emp);

  //delete 
  const remove = async (id?: number) => {
    if (!id) return;
    //ยืนยันการลบ
    if (!confirm("ยืนยันการลบพนักงานนี้?")) return;
    await axios.delete(`${BASE_URL}/employees/${id}`);
    await load();
  };

  const resetForm = () =>
    setForm({
      full_name: "",
      email: "",
      phone: "",
      salary: undefined,
      hire_date: "",
      username: "",
      password: "",
      role: "employee",
    });

  // ค้นหาเฉพาะชื่อ
  const filtered = useMemo(() => {
    //ไม่มีคำค้น แสดงทั้งหมกด
    if (!q.trim()) return items;
    //แปลงเป็นตัวพิมพ์เล็ก แล้วกรองชื่อ
    const kw = q.trim().toLowerCase();
    return items.filter((e) => e.full_name.toLowerCase().includes(kw));
  }, [items, q]);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-blue-800">
         จัดการพนักงาน
      </h2>

      {/* ช่องค้นหา */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-white shadow-sm rounded-xl p-4 mb-6">
        <div className="relative flex-1">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ค้นหาชื่อพนักงาน..."
            className="w-full border border-gray-200 rounded-lg px-4 py-2 pl-10 focus:outline-none 
                     focus:ring-2 focus:ring-blue-400 focus:border-blue-400 bg-white/80"
          />
        </div>
        <div className="flex gap-2 items-center">
          {/* ปุมล้างคำค้นหา */}
          {q && (
            <button
              onClick={() => setQ("")}
              className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition"
            >
              ล้างคำค้นหา
            </button>
          )}
          <span className="text-sm text-gray-600">
            พบ {filtered.length} รายการ
          </span>
        </div>
      </div>

      {/* ฟอร์มเพิ่ม / แก้ไข */}
      <form
        onSubmit={save}
        className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-white p-5 rounded-xl shadow-md border border-gray-100 mb-8"
      >
        <input
          name="full_name"
          placeholder="ชื่อ-นามสกุล"
          value={form.full_name}
          onChange={onChange}
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
          required
        />
        <input
          name="email"
          placeholder="อีเมล"
          value={form.email || ""}
          onChange={onChange}
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
        />
        <input
          name="phone"
          placeholder="เบอร์โทร"
          value={form.phone || ""}
          onChange={onChange}
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
        />
        <input
          name="salary"
          type="number"
          placeholder="เงินเดือน"
          value={form.salary ?? ""}
          onChange={onChange}
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
        />
        <input
          name="hire_date"
          placeholder="วันบรรจุ (YYYY-MM-DD)"
          value={form.hire_date || ""}
          onChange={onChange}
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
        />
        <input
          name="username"
          placeholder="username"
          value={form.username}
          onChange={onChange}
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
          required
        />
        <input
          name="password"
          placeholder="password"
          value={form.password}
          onChange={onChange}
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
          required
        />
        <select
          name="role"
          value={form.role}
          onChange={onChange}
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300"
        >
          <option value="employee">employee</option>
          <option value="admin">admin</option>
        </select>

        <div className="col-span-full flex gap-3 mt-2">
          <button
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700
                       text-white px-5 py-2 rounded-lg font-medium shadow-sm transition"
          >
            {form.id ? "อัปเดตข้อมูล" : "+ เพิ่มพนักงาน"}
          </button>
          <button
            type="button"
            onClick={resetForm}
            className="px-5 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
          >
            ล้างฟอร์ม
          </button>
        </div>
      </form>

      {/* ตารางแสดงผล */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        {loading ? (
          <p className="p-4 text-gray-500"> กำลังโหลดข้อมูล...</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800">
              <tr>
                <th className="p-3 text-left">ชื่อพนักงาน</th>
                <th>เบอร์โทร</th>
                <th>อีเมล</th>
                <th>ตำแหน่ง</th>
                <th className="p-3 text-center">การจัดการ</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e, i) => (
                <tr
                  key={e.id}
                  className={`border-t ${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-blue-50 transition`}
                >
                  <td className="p-3 font-medium text-gray-800">{e.full_name}</td>
                  <td className="text-center">{e.phone || "-"}</td>
                  <td className="text-center">{e.email || "-"}</td>
                  <td className="text-center ">
                    {e.role === "admin" ? (
                      <span className="bg-yellow-200 text-yellow-900 px-2 py-1 rounded-full text-xs font-semibold">
                        Admin
                      </span>
                    ) : (
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-semibold">
                        Employee
                      </span>
                    )}
                  </td>
                  <td className="p-2 text-center">

                    <button
                      onClick={() => edit(e)}
                      className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-sm transition"
                    >
                      แก้ไข
                    </button>

                    <button
                      onClick={() => remove(e.id)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md shadow-sm ml-2 transition"
                    >
                      ลบ
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-6 text-gray-500">
                    ไม่พบพนักงานชื่อ “{q}”
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default EmployeesManager;
