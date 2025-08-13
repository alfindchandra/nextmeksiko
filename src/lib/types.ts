export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin_pusat" | "admin_ruko";
  ruko_id?: number;
  ruko?: Ruko;
  is_active: boolean;
}

export interface Ruko {
  id: number;
  kode_ruko: string;
  nama_ruko: string;
  alamat: string;
  kota: string;
  nomor_telepon?: string;
  is_active: boolean;
}

export interface Product {
  id: number;
  kode_barang: string;
  nama_barang: string;
  deskripsi?: string;
  category_id: number;
  category: Category;
  harga_beli: number;
  harga_jual: number;
  stok_minimum: number;
  satuan: string;
  is_active: boolean;
}

export interface Category {
  id: number;
  nama_kategori: string;
  deskripsi?: string;
  is_active: boolean;
}

export interface Inventory {
  id: number;
  product_id: number;
  product: Product;
  ruko_id?: number;
  ruko?: Ruko;
  stok_tersedia: number;
  stok_reserved: number;
  status_stok: string;
}

export interface Sale {
  id: number;
  kode_penjualan: string;
  ruko_id: number;
  ruko: Ruko;
  total_amount: number;
  total_profit: number;
  status: string;
  tanggal_penjualan: string;
  user_id: number;
  user: User;
  catatan?: string;
  items: SaleItem[];
}

export interface SaleItem {
  id: number;
  product_id: number;
  product: Product;
  jumlah: number;
  harga_jual: number;
  harga_beli: number;
  subtotal: number;
  profit: number;
}

export interface Shipment {
  id: number;
  kode_pengiriman: string;
  ruko_id: number;
  ruko: Ruko;
  status: "dalam_perjalanan" | "selesai" | "dibatalkan";
  tanggal_pengiriman: string;
  tanggal_diterima?: string;
  catatan?: string;
  pengirim_id: number;
  pengirim: User;
  penerima_id?: number;
  penerima?: User;
  items: ShipmentItem[];
}

export interface ShipmentItem {
  id: number;
  product_id: number;
  product: Product;
  jumlah_dikirim: number;
  jumlah_diterima?: number;
}

export interface ApiResponse<T> {
  status: "success" | "error";
  message?: string;
  data: T;
}

export interface DashboardData {
  sales?: {
    today: number;
    this_month: number;
    trend?: Array<{ date: string; total: number }>;
  };
  inventory?: {
    low_stock_items: number;
    total_stock_value: number;
    total_products?: number;
  };
  operations?: {
    pending_shipments: number;
    pending_purchase_orders?: number;
    incoming_shipments?: number;
  };
  top_rukos?: Array<{
    ruko_id: number;
    ruko_name: string;
    total_sales: number;
    total_revenue: number;
  }>;
}
