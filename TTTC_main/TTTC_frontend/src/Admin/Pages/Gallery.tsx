import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "@/services/api/client";
import { endpoints } from "@/services/api/endpoints";

export default function Photos() {
  const navigate = useNavigate();

  const [photos, setPhotos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    image: null,
  });

  const [newCategory, setNewCategory] = useState("");


  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
  };
  const fetchCategories = async () => {
    try {
      const response = await api.get(endpoints.gallery.list);

      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.results || [];

      setCategories(data);
    } catch (err) {
      setCategories([]);
    }
  };
  const fetchPhotos = async () => {
    try {
      setLoading(true);

      const response = await api.get(endpoints.gallery.list_photos);

      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.results || [];

      setPhotos(data);
    } catch (err) {
      setPhotos([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
  fetchCategories();
  fetchPhotos();
}, []);

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const getImageUrl = (image_url) => {
    if (!image_url) return "";
    if (image_url.startsWith("http") || image_url.startsWith("data:")) {
      return image_url;
    }
    return `${BASE_URL}${image_url}`;
  };

  //  Add Category
  const handleAddCategory = async () => {
    if (!newCategory.trim()) return;

    try {
      const slug = generateSlug(newCategory);

      await api.post(endpoints.gallery.list, {
        name: newCategory,
        slug: slug,
      });

      setNewCategory("");
      fetchCategories();
    } catch (err) {
      console.error("Category create failed");
    }
  };

  //  Add Photo
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.image) return;

    const reader = new FileReader();

    reader.onloadend = async () => {
      try {
        await api.post(endpoints.gallery.list_photos, {
          category_id: Number(form.category),
          title: form.title,
          description: form.description,
          image: reader.result,
        });

        setForm({
          title: "",
          description: "",
          category: "",
          image: null,
        });

        fetchPhotos();
      } catch (err) {
        console.error("Photo upload failed");
      }
    };

    reader.readAsDataURL(form.image);
  };

  //  Delete Photo
  const handleDeletePhoto = async (id) => {
    try {
      await api.delete(endpoints.gallery.list_id.replace(":id", String(id)));
      setPhotos((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Delete failed");
    }
  };

  const filteredPhotos =
    selectedCategory === "All"
      ? photos
      : photos.filter(
          (photo) => photo.category?.slug === selectedCategory
        );
  
    // Delete Category with Confirmation
    const handleDeleteCategory = async (slug) => {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this category?"
      );

      if (!confirmDelete) return;

      try {
        await api.delete(
          endpoints.gallery.slug.replace(":slug", slug)
        );

        setCategories((prev) =>
          prev.filter((cat) => cat.slug !== slug)
        );

        if (selectedCategory === slug) {
          setSelectedCategory("All");
        }

        fetchPhotos();
      } catch (err) {
        console.error("Category delete failed", err.response);
      }
    };
    const sortedCategories = [...categories].sort((a, b) =>
  a.name.localeCompare(b.name)
);

  return (
  <div className="p-4 sm:p-6 md:p-8 bg-gray-50 min-h-screen">
    <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-6 sm:mb-8">
      Gallery <span className="text-black">Management</span>
    </h1>

    {/* ================= ADD CATEGORY ================= */}
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow mb-6 sm:mb-8">
      <h2 className="font-semibold mb-4">Add New Category</h2>

      {/* Mobile = column | Desktop = row */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          placeholder="Enter Category Name *"
          className="border px-4 py-2 rounded w-200 sm:w-50"
          required
        />
        <button
          onClick={handleAddCategory}
          className="bg-primary text-white px-6 py-2 rounded w-full sm:w-auto"
        >
          Add Category
        </button>
      </div>
    </div>

    {/* ================= UPLOAD IMAGE ================= */}
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow mb-8 sm:mb-10">
      <h2 className="font-semibold mb-4">Upload New Image</h2>

      <form onSubmit={handleSubmit}>
        {/* Mobile = 1 column | Desktop = 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Title *"
            className="border px-3 py-2 rounded w-full"
            required
          />

          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description *"
            className="border px-3 py-2 rounded w-full"
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border px-3 py-2 rounded w-full"
            required
          >
            <option value="">Select Category *</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <input
            type="file"
            name="image"
            onChange={handleChange}
            className="border px-3 py-2 rounded w-full"
            required
          />
        </div>

        <button className="w-full text-center bg-primary text-white py-3 rounded">
          Upload Image
        </button>
      </form>
    </div>

    {/* ================= CATEGORY FILTER ================= */}
<div className="flex flex-wrap gap-3 mb-8">

  {/* ALL Button */}
  <button
    onClick={() => setSelectedCategory("All")}
    className={`px-4 py-2 rounded-full text-sm font-medium transition ${
      selectedCategory === "All"
        ? "bg-primary text-white"
        : "border border-gray-300 bg-white hover:bg-gray-100"
    }`}
  >
    All
  </button>

  {/* CATEGORY LIST */}
  {sortedCategories.map((cat) => (
    <div
      key={cat.id}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${
        selectedCategory === cat.slug
          ? "bg-primary text-white"
          : "border border-gray-300 bg-white hover:bg-gray-100"
      }`}
    >
      <button
        onClick={() => setSelectedCategory(cat.slug)}
        className="whitespace-nowrap"
      >
        {cat.name}
      </button>

      <Trash2
        size={14}
        className="cursor-pointer text-red-500 hover:scale-110 transition"
        onClick={() => handleDeleteCategory(cat.slug)}
      />
    </div>
  ))}

</div>

    {/* ================= PHOTO GRID ================= */}
    {loading ? (
      <p>Loading...</p>
    ) : filteredPhotos.length > 0 ? (
      /* Mobile = 1 col | Tablet = 2 | Desktop = 4 */
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredPhotos.map((photo) => (
          <div key={photo.id} className="bg-white rounded-xl shadow">
            <img
              src={getImageUrl(photo.image_url)}
              alt={photo.title}
              className="h-48 w-full object-cover rounded-t-xl"
            />

            <div className="p-4">
              <h3 className="font-semibold">{photo.title}</h3>

              <p className="text-sm text-gray-500">
                {photo.description}
              </p>

              <p className="text-xs text-blue-600 mt-2">
                {photo.category?.name}
              </p>

              <div className="flex justify-end mt-4">
                <button
                  onClick={() => handleDeletePhoto(photo.id)}
                  className="text-red-500"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="text-center text-gray-500 py-12 sm:py-16 bg-white rounded-xl shadow">
        No images found.
      </div>
    )}
  </div>
);
}
