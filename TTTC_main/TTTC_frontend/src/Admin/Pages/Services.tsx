import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import * as Icons from "lucide-react";
import { Pencil, Trash2 } from "lucide-react";
import { endpoints } from "@/services/api/endpoints";
import { api } from "@/services/api/client";

import {
  Activity,
  Award,
  Baby,
  BookOpen,
  Brain,
  Calculator,
  ClipboardList,
  Dna,
  Ear,
  Eye,
  GraduationCap,
  HandHeart,
  HeartPulse,
  HelpingHand,
  Library,
  Lightbulb,
  Mic,
  Notebook,
  PenTool,
  Puzzle,
  School,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Target,
  Timer,
  UserCheck,
  Users,
} from "lucide-react";

const iconList = {
  Activity,
  Award,
  Baby,
  BookOpen,
  Brain,
  Calculator,
  ClipboardList,
  Dna,
  Ear,
  Eye,
  GraduationCap,
  HandHeart,
  HeartPulse,
  HelpingHand,
  Library,
  Lightbulb,
  Mic,
  Notebook,
  PenTool,
  Puzzle,
  School,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Target,
  Timer,
  UserCheck,
  Users,
};


export default function Service() {
  const navigate = useNavigate();
  
  const token = localStorage.getItem("token");

  const [data, setData] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    icon: "",
  });

  const [errors, setErrors] = useState({
    title: "",
    description: "",
    icon: "",
  });

  // ================= FETCH =================
    const fetchData = async () => {
        try {
          setLoading(true);
          setError(null);
          const res = await api.get(endpoints.services.list);

          const result = res.data;
          const allData = result?.results ? result.results : result;

          setData(allData);
        } catch (err: any) {
          if (err.response?.status === 401) {
            setError("Session expired. Please login again.");
            setTimeout(() => navigate(endpoints.admin.login), 1000);
          } else {
            setError(err.message || "Something went wrong.");
          }
        } finally {
          setLoading(false);
        }
      };

      useEffect(() => {
        fetchData();
      }, []);

  // ================= OUTSIDE CLICK =================
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ================= INPUT CHANGE =================
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ================= SUBMIT =================
  const handleSubmit = async () => {
    let newErrors: any = {};

    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.description.trim()) newErrors.description = "Description is required";
    if (!form.icon) newErrors.icon = "Please select an icon";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);

      if (editingId) {
        // UPDATE
        await api.put(`${endpoints.services.list}${editingId}/`, form);
      } else {
        // CREATE
        await api.post(endpoints.services.list, form);
      }

      // Reset
      setForm({ title: "", description: "", icon: "" });
      setEditingId(null);
      setErrors({ title: "", description: "", icon: "" });

      fetchData();
    } catch (err: any) {
      console.log(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  // ================= EDIT =================
  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      description: item.description,
      icon: item.icon,
    });

    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // ================= DELETE =================
    const handleDelete = async (id: number) => {
      if (!window.confirm("Delete this service?")) return;

      try {
        await api.delete(`${endpoints.services.list}${id}/`);
        fetchData();
      } catch (err: any) {
        console.log(err.response?.data || err.message);
      }
    };

return (
  <div className="px-4  sm:px-6 md:px-10 py-6 bg-gray-50 min-h-screen">
    <div className="max-w-7xl mx-auto">

      {/* ================= TITLE ================= */}
      <h2 className="text-2xl pt-8 sm:text-3xl font-bold mb-6 md:mb-8 text-primary">
        Services<span className="text-black"> Management</span>
      </h2>

      {/* ================= FORM ================= */}
      <div
        ref={formRef}
        className="bg-white p-5 sm:p-8 rounded-2xl shadow mb-8 md:mb-10"
      >
        <h3 className="text-lg sm:text-xl font-semibold mb-6">
          {editingId ? "Edit Service" : "Add New Service"}
        </h3>

        <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:gap-4">
          {/* ICON DROPDOWN */}
          <div className="relative w-full sm:w-80" ref={dropdownRef}>
            {errors.icon && (
              <p className="text-red-500 text-sm mb-1">{errors.icon}</p>
            )}
            <div
              onClick={() => setOpenDropdown(!openDropdown)}
              className={`border rounded-xl px-4 py-3 bg-white cursor-pointer flex items-center justify-between ${
                errors.icon ? "border-red-500" : ""
              }`}
            >
              <span className="flex items-center gap-2 text-sm sm:text-base">
                {form.icon &&
                iconList[form.icon as keyof typeof iconList] ? (
                  (() => {
                    const SelectedIcon =
                      iconList[form.icon as keyof typeof iconList];
                    return <SelectedIcon size={18} className="text-primary" />;
                  })()
                ) : null}
                {form.icon || "Choose an icon"}
              </span>
              <Icons.ChevronDown
                size={18}
                className={`transition ${openDropdown ? "rotate-180" : ""}`}
              />
            </div>

            {openDropdown && (
              <div className="absolute mt-2 w-full sm:w-80 bg-white border rounded-xl shadow-xl max-h-48 overflow-y-auto z-50">
                {Object.keys(iconList).map((iconName) => {
                  const IconComp = iconList[iconName as keyof typeof iconList];
                  return (
                    <div
                      key={iconName}
                      onClick={() => {
                        setForm({ ...form, icon: iconName });
                        setOpenDropdown(false);
                        setErrors({ ...errors, icon: "" });
                      }}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-primary/10 cursor-pointer"
                    >
                      <IconComp size={18} className="text-primary" />
                      {iconName}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* TITLE */}
          <div className="w-full sm:w-80">
            {errors.title && (
              <p className="text-red-500 text-sm mb-1">{errors.title}</p>
            )}
            <input
              name="title"
              placeholder="Enter service title"
              value={form.title}
              onChange={handleChange}
              className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 transition ${
                errors.title
                  ? "border-red-500 focus:ring-red-300"
                  : "focus:ring-primary/40"
              }`}
            />
          </div>

          {/* DESCRIPTION */}
          <div className="w-full sm:w-80">
            {errors.description && (
              <p className="text-red-500 text-sm mb-1">{errors.description}</p>
            )}
            <textarea
              name="description"
              placeholder="Enter service description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 transition ${
                errors.description
                  ? "border-red-500 focus:ring-red-300"
                  : "focus:ring-primary/40"
              }`}
            />
          </div>
        </div>

        {/* BUTTONS */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleSubmit}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition w-full sm:w-auto"
          >
            {editingId ? "Update Service" : "Add Service"}
          </button>

          {editingId && (
            <button
              onClick={() => {
                setEditingId(null);
                setForm({ title: "", description: "", icon: "" });
                setErrors({ title: "", description: "", icon: "" });
              }}
              className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded-xl font-semibold w-full sm:w-auto"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* ================= DISPLAY ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item) => {
          const IconComponent =
            iconList[item.icon as keyof typeof iconList] || Icons.HelpCircle;

          return (
            <div
              key={item.id}
              className="bg-white p-6 rounded-xl shadow relative hover:shadow-lg transition flex flex-col items-start text-center"
            >
              <div className="absolute top-4 right-4 flex gap-3">
                <Pencil
                  size={18}
                  className="cursor-pointer text-yellow-500"
                  onClick={() => handleEdit(item)}
                />
                <Trash2
                  size={18}
                  className="cursor-pointer text-red-500"
                  onClick={() => handleDelete(item.id)}
                />
              </div>

              {/* ================= ICON BACKGROUND ================= */}
              <div className="w-14 h-14 sm:w-14 sm:h-14 flex items-center justify-center rounded-xl bg-primary/20 text-primary mb-4">
                <IconComponent size={28} />
              </div>

              <h4 className="text-lg sm:text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-gray-600 text-sm text-left sm:text-base">{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);
}
