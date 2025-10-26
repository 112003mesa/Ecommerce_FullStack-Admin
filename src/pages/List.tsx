import axios from "axios"
import { useEffect, useState } from "react"
import { backendUrl, currency } from "../App"
import { toast } from "react-toastify"
import type { ProductType } from "../type";
import { Trash2 } from "lucide-react"

const List = ({ token }: { token: string | '' }) => {
  const [list, setList] = useState<ProductType[]>([])

  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list')
      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message)
      }
    } catch (error: any) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const removeProduct = async (id: string) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/product/remove",
        { id },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList()
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      console.log(error);
      toast.error(error.message);
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  return (
    <div className="p-4">
      <p className="mb-4 font-semibold text-xl">All Products</p>

      {/* Header */}
      <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_60px] items-center py-3 px-4 border-b border-gray-300 text-sm font-semibold bg-gray-100 rounded-t-lg">
        <span>Image</span>
        <span>Name</span>
        <span>Category</span>
        <span>Price</span>
        <span className="text-center">Action</span>
      </div>

      {/* Products */}
      <div className="flex flex-col">
        {list.map((product) => (
          <div
            key={product._id}
            className="grid grid-cols-[1fr_3fr_1fr_1fr_60px] items-center gap-4 py-3 px-4 border-b border-gray-200 text-sm hover:bg-gray-50 transition rounded-lg"
          >
            {/* Product Image */}
            <img
              src={product.image[0]}
              alt={product.name}
              className="w-16 h-16 object-cover rounded-lg border shadow-sm"
            />

            {/* Product Name */}
            <span className="font-medium">{product.name}</span>

            {/* Category */}
            <span className="capitalize text-gray-600">{product.category}</span>

            {/* Price */}
            <span className="font-semibold">{currency}{product.price}</span>

            {/* Delete Icon */}
            <button
              onClick={() => removeProduct(product._id)}
              className="flex justify-center items-center text-red-600 hover:text-red-800 transition"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default List
