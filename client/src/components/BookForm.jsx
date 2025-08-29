import { useState } from "react";

const BookForm = ({ onAddBook }) => {
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    cover: ""
    });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preview, setPreview] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Set preview image when cover URL changes
    if (name === "cover" && value) {
      setPreview(value);
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.desc.trim()) newErrors.desc = "Description is required";
    if (!formData.cover.trim()) newErrors.cover = "Cover URL is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call delay
    setTimeout(() => {
      onAddBook(formData);

      // Reset form
      setFormData({
        title: "",
        desc: "",
        cover: "",
      });
      setPreview("");
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <div className="bg-white rounded-md border border-gray-200  overflow-hidden">
      <div 
        className="flex items-center justify-between px-3 py-2.5 border-b border-gray-100 cursor-pointer hover:bg-gray-50"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center">
          <svg 
            className={`w-4 h-4 text-amber-600 mr-2 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
          <h3 className="text-base font-medium text-gray-800">Add New Book</h3>
        </div>
        {preview && (
          <div className="w-8 h-8 rounded-md overflow-hidden">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-cover"
              onError={() =>
                setPreview("https://via.placeholder.com/150?text=No+Image")
              }
            />
          </div>
        )}
      </div>

      <div 
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <form onSubmit={handleSubmit} className="p-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="title"
                className="block text-xs font-medium text-gray-700 mb-1"
              >
                Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-2 py-1.5 text-sm border rounded-md focus:outline-none focus:ring-1 ${
                  errors.title
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-300 focus:ring-amber-200"
                }`}
                placeholder="Enter book title"
              />
              {errors.title && (
                <p className="mt-0.5 text-xs text-red-500">{errors.title}</p>
              )}
            </div>

            <div className="md:row-span-2">
              <label
                htmlFor="desc"
                className="block text-xs font-medium text-gray-700 mb-1"
              >
                Description
              </label>
              <textarea
                id="desc"
                name="desc"
                rows="4"
                value={formData.desc}
                onChange={handleChange}
                className={`w-full px-2 py-1.5 text-sm border rounded-md focus:outline-none focus:ring-1 ${
                  errors.desc
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-300 focus:ring-amber-200"
                }`}
                placeholder="Enter book description"
              ></textarea>
              {errors.desc && (
                <p className="mt-0.5 text-xs text-red-500">{errors.desc}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="cover"
                className="block text-xs font-medium text-gray-700 mb-1"
              >
                Cover Image URL
              </label>
              <input
                type="text"
                id="cover"
                name="cover"
                value={formData.cover}
                onChange={handleChange}
                className={`w-full px-2 py-1.5 text-sm border rounded-md focus:outline-none focus:ring-1 ${
                  errors.cover
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-300 focus:ring-amber-200"
                }`}
                placeholder="Enter image URL"
              />
              {errors.cover && (
                <p className="mt-0.5 text-xs text-red-500">{errors.cover}</p>
              )}
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFormData({ title: "", desc: "", cover: "" });
                setPreview("");
                setErrors({});
              }}
              className="mr-2 px-3 py-1.5 border border-gray-300 rounded-md text-xs font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-gray-500 focus:ring-offset-1"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-3 py-1.5 rounded-md text-white text-xs font-medium ${
                isSubmitting
                  ? "bg-amber-400 cursor-not-allowed"
                  : "bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:ring-offset-1"
              }`}
            >
              {isSubmitting ? "Adding..." : "Add Book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;
