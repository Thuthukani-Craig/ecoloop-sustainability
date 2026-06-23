/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  category: 'compost' | 'bins' | 'digesters' | 'consulting';
  images: string[];
  specs: { label: string; value: string }[];
  carbonOffsetLbs: number; // Annual carbon offset impact
  stock: number;
  status: 'In Stock' | 'Low Stock' | 'Pre-Order';
  features: string[];
}

export interface Review {
  id: string;
  userName: string;
  userImage?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  items: { productName: string; quantity: number; price: number; image: string }[];
  status: 'Processing' | 'Shipped' | 'Delivered' | 'In Transit';
  shippingAddress: string;
  paymentMethod: string;
  carbonSaved: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  author: { name: string; role: string; avatar: string };
  tags: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
