export type SizeType = "S" | "M" | "L" | "XL" | "XXL";

export type ProductType = {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string[];
  category: string;
  subCategory: string;
  sizes: SizeType[];
  bestseller: boolean;
  date: number;
  __v: number;
};

export type OrderItem = {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string[];
  category: string;
  subCategory: string;
  bestseller: boolean;
  date: number;
  sizes: string[];
  selectedSize: string;
  quantity: number;
};

export type OrderAddress = {
  firstName: string;
  lastName: string;
  email: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zip: string;
  phone: string;
};

export type Order = {
  _id: string;
  userId: string;
  amount: number;
  payment: boolean;
  paymentMethod: string;
  status: string;
  date: number;
  address: OrderAddress;
  items: OrderItem[];
};