import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { assets } from "../components/admin_assets/assets";
import type { Order } from "../type";

const Orders = ({ token }: { token: string }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchAllOrders = async () => {
    if (!token) return;

    try {
      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.message);
      console.error(error);
    }
  };

  const statusHandler = async (
    e: React.ChangeEvent<HTMLSelectElement>,
    orderId: string
  ) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/order/status",
        { orderId, status: e.target.value },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("Order status updated successfully!");
        await fetchAllOrders();
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.message);
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div className="p-6">
      <h3 className="text-2xl font-semibold mb-6 text-gray-800">
        Orders Management
      </h3>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">No orders found.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 grid grid-cols-1 md:grid-cols-[0.3fr_1.8fr_1.2fr_1fr_0.6fr] gap-6 items-start hover:shadow-md transition-shadow duration-300"
            >
              {/* Order Icon */}
              <div className="flex justify-center">
                <img
                  src={assets.parcel_icon}
                  alt="Order Icon"
                  className="w-10 h-10 object-contain"
                />
              </div>

              {/* Items */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-2 text-sm">
                  Ordered Items:
                </h4>
                {order.items.map((item, i) => (
                  <p key={i} className="text-gray-700 text-sm">
                    {item.name} × {item.quantity}{" "}
                    <span className="text-gray-500">
                      ({item.selectedSize})
                    </span>
                  </p>
                ))}
              </div>

              {/* Address */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-2 text-sm">
                  Shipping Address:
                </h4>
                <p className="text-gray-700 text-sm">
                  {order.address.firstName} {order.address.lastName}
                </p>
                <p className="text-gray-600 text-sm">
                  {order.address.street}, {order.address.city},{" "}
                  {order.address.state}, {order.address.country}{" "}
                  {order.address.zip}
                </p>
                <p className="text-gray-600 text-sm mt-1">
                  📞 {order.address.phone}
                </p>
              </div>

              {/* Order Info */}
              <div className="text-sm">
                <p>
                  <span className="font-medium text-gray-800">Items:</span>{" "}
                  {order.items.length}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Payment:</span>{" "}
                  {order.payment ? (
                    <span className="text-green-600 font-medium">Done</span>
                  ) : (
                    <span className="text-red-500 font-medium">Pending</span>
                  )}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Method:</span>{" "}
                  {order.paymentMethod}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Date:</span>{" "}
                  {new Date(order.date).toLocaleDateString("en-GB")}
                </p>
              </div>

              {/* Status & Amount */}
              <div className="flex flex-col gap-3">
                <p className="font-semibold text-gray-800">
                  {currency} {order.amount}
                </p>
                <select
                  className="border border-gray-300 rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  value={order.status}
                  onChange={(e) => statusHandler(e, order._id)}
                >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Packing">Packing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
