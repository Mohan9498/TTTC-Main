import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import { endpoints } from "@/services/api/endpoints";
import { api } from "@/services/api/client";

export default function Question() {
  const navigate = useNavigate();

  const [data, setData] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    question: "",
    description: "",
  });

  const [errors, setErrors] = useState({
    question: "",
    description: "",
  });

  const formRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // ================= FETCH =================
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get(endpoints.ques.list);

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

  // ================= INPUT CHANGE =================
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ================= VALIDATION + SUBMIT =================
  const handleSubmit = async () => {
    let newErrors = {
      question: "",
      description: "",
    };

    if (!form.question.trim()) {
      newErrors.question = "Question is required";
    }

    if (!form.description.trim()) {
      newErrors.description = "Description is required";
    }

    setErrors(newErrors);

    if (newErrors.question || newErrors.description) return;

    try {
      if (editingId) {
        await api.put(
          endpoints.ques.list_id(editingId),
          form
        );
      } else {
        await api.post(
          endpoints.ques.list,
          form
        );
      }

      setForm({ question: "", description: "" });
      setEditingId(null);
      setErrors({ question: "", description: "" });

      fetchData();
    } catch (err: any) {
      console.error(err);
    }
  };

  // ================= EDIT =================
  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setForm({
      question: item.question,
      description: item.description,
    });

    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // ================= DELETE =================
  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this question?")) return;

    try {
      await api.delete(endpoints.ques.list_id(id));

      // Remove instantly without refetch
      setData((prev) => prev.filter((item) => item.id !== id));
    } catch (err: any) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="mb-6 pt-8 sm:mb-8 text-2xl sm:text-3xl font-bold text-primary">
          Question<span className="text-black"> Management</span>
        </h2>

        {/* ================= FORM ================= */}
        <div
          ref={formRef}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 mb-8 sm:mb-10"
        >
          <h3 className="text-lg sm:text-xl font-semibold mb-4">
            {editingId ? "Edit Question" : "Add New Question"}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Question */}
            <div className="flex flex-col">
              {errors.question && (
                <span className="text-red-500 text-sm mb-1">
                  {errors.question}
                </span>
              )}

              <input
                name="question"
                placeholder="Enter Question *"
                value={form.question}
                onChange={handleChange}
                className={`w-full border p-3 rounded-xl outline-none transition focus:ring-2 focus:ring-primary/30 ${
                  errors.question ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>

            {/* Description */}
            <div className="flex flex-col">
              {errors.description && (
                <span className="text-red-500 text-sm mb-1">
                  {errors.description}
                </span>
              )}

              <input
                name="description"
                placeholder="Enter Description *"
                value={form.description}
                onChange={handleChange}
                className={`w-full border p-3 rounded-xl outline-none transition focus:ring-2 focus:ring-primary/30 ${
                  errors.description ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={handleSubmit}
              className="w-full sm:w-auto bg-primary text-white px-6 py-2.5 rounded-xl font-medium hover:opacity-95 active:scale-[0.99] transition"
            >
              {editingId ? "Update Question" : "Add Question"}
            </button>

            {editingId && (
              <button
                onClick={() => {
                  setEditingId(null);
                  setForm({ question: "", description: "" });
                  setErrors({ question: "", description: "" });
                }}
                className="w-full sm:w-auto bg-gray-500 text-white px-6 py-2.5 rounded-xl font-medium hover:opacity-95 active:scale-[0.99] transition"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* ================= DISPLAY ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 relative"
            >
              {/* Icons */}
              <div className="absolute top-4 right-4 flex gap-3">
                <button
                  type="button"
                  className="p-2 rounded-xl hover:bg-yellow-50 transition"
                  onClick={() => handleEdit(item)}
                  aria-label="Edit"
                >
                  <Pencil size={18} className="text-yellow-600" />
                </button>

                <button
                  type="button"
                  className="p-2 rounded-xl hover:bg-red-50 transition"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete"
                >
                  <Trash2 size={18} className="text-red-600" />
                </button>
              </div>

              {/* Add padding-right so text doesn't clash with icons */}
              <div className="pr-16">
                <h4 className="text-base sm:text-lg font-bold mb-2 break-words">
                  {item.question}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed break-words">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}