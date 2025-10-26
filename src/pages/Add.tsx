import { useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { Upload, Trash2 } from "lucide-react";
import { toast } from "react-toastify";

type AddProps = {
  token: string;
};

const Add: React.FC<AddProps> = ({ token }) => {
  const [images, setImages] = useState<(File | null)[]>([null, null, null, null]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState<string[]>([]);
  const [loading, setLoading] = useState(false)

  const toggleSize = (size: string) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleImageChange = (index: number, file: File) => {
    setImages((prev) => {
      const updated = [...prev];
      updated[index] = file;
      return updated;
    });
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => {
      const updated = [...prev];
      updated[index] = null;
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true)
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", String(bestseller));
      formData.append("sizes", JSON.stringify(sizes));

      images.forEach((img, i) => {
        if (img) formData.append(`image${i + 1}`, img);
      });

      const response = await axios.post(
        backendUrl + "/api/product/add",
        formData,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        // Reset form
        setName("");
        setDescription("");
        setPrice("");
        setCategory("Men");
        setSubCategory("Topwear");
        setBestseller(false);
        setSizes([]);
        setImages([null, null, null, null]);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoading(false)
    }
  };

  return (
    <div className="w-full relative">
      {loading ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center animate-fadeIn">
            <div className="w-10 h-10 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
            <p className="mt-3 font-medium text-gray-700">Adding Product...</p>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col w-full items-start gap-4"
        >
          {/* Upload Images */}
          <div>
            <p className="mb-2 font-medium">Upload Images</p>
            <div className="flex gap-3 flex-wrap">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="relative group w-40 h-40 border rounded-2xl overflow-hidden bg-gray-100 flex items-center justify-center"
                >
                  {img ? (
                    <img
                      className="w-full h-full object-cover"
                      src={URL.createObjectURL(img)}
                      alt="Product Preview"
                    />
                  ) : (
                    <label
                      htmlFor={`image${i + 1}`}
                      className="cursor-pointer flex flex-col items-center justify-center text-gray-500"
                    >
                      <Upload className="w-10 h-10 mb-1 opacity-70" />
                      <span className="text-sm">Upload</span>
                      <input
                        type="file"
                        id={`image${i + 1}`}
                        hidden
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleImageChange(i, e.target.files[0]);
                          }
                        }}
                      />
                    </label>
                  )}

                  {/* Overlay عند hover */}
                  {img && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      {/* Change Icon */}
                      <label
                        htmlFor={`image${i + 1}`}
                        className="cursor-pointer p-3 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-md transition"
                      >
                        <Upload className="w-6 h-6 text-white" />
                        <input
                          type="file"
                          id={`image${i + 1}`}
                          hidden
                          accept="image/*"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleImageChange(i, e.target.files[0]);
                            }
                          }}
                        />
                      </label>

                      {/* Remove Icon */}
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(i)}
                        className="p-3 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-md transition"
                      >
                        <Trash2 className="w-6 h-6 text-white" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Product Name */}
          <div className="w-full">
            <p className="mb-2 font-medium">Product Name</p>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full max-w-[500px] px-3 py-2 border border-gray-300 rounded"
              type="text"
              placeholder="Type here"
              required
            />
          </div>

          {/* Product Description */}
          <div className="w-full">
            <p className="mb-2 font-medium">Product Description</p>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full max-w-[500px] px-3 py-2 border border-gray-300 rounded"
              placeholder="Write content"
              required
            ></textarea>
          </div>

          {/* Category, Subcategory & Price */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:gap-8">
            <div>
              <p className="mb-2 font-medium">Product Category</p>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded"
              >
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
              </select>
            </div>

            <div>
              <p className="mb-2 font-medium">Sub Category</p>
              <select
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded"
              >
                <option value="Topwear">Topwear</option>
                <option value="Bottomwear">Bottomwear</option>
                <option value="Winterwear">Winterwear</option>
              </select>
            </div>

            <div>
              <p className="mb-2 font-medium">Product Price</p>
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2 sm:w-[120px] border border-gray-300 rounded"
                type="number"
                placeholder="25"
              />
            </div>
          </div>

          {/* Sizes */}
          <div>
            <p className="mb-2 font-medium">Product Sizes</p>
            <div className="flex gap-3">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <div
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`px-3 py-1 cursor-pointer rounded ${sizes.includes(size) ? "bg-black text-white" : "bg-slate-200"
                    }`}
                >
                  {size}
                </div>
              ))}
            </div>
          </div>

          {/* Bestseller */}
          <div className="flex gap-2 mt-2 items-center">
            <input
              type="checkbox"
              id="bestseller"
              checked={bestseller}
              onChange={(e) => setBestseller(e.target.checked)}
            />
            <label className="cursor-pointer" htmlFor="bestseller">
              Add to Bestseller
            </label>
          </div>

          <button
            disabled={loading}
            className={`w-28 py-3 mt-4 rounded text-white ${loading ? "bg-gray-500 cursor-not-allowed" : "bg-black hover:bg-gray-800"
              }`}
            type="submit"
          >
            {loading ? "Loading..." : "ADD"}
          </button>
        </form>
      )
      }
    </div>
  );
};

export default Add;
