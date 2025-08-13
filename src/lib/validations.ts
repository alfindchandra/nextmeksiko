import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

export const productSchema = z.object({
  kode_barang: z.string().min(1, "Kode barang wajib diisi"),
  nama_barang: z.string().min(1, "Nama barang wajib diisi"),
  deskripsi: z.string().optional(),
  category_id: z.number().min(1, "Pilih kategori"),
  harga_beli: z.number().min(0, "Harga beli tidak valid"),
  harga_jual: z.number().min(0, "Harga jual tidak valid"),
  stok_minimum: z.number().min(0, "Stok minimum tidak valid"),
  satuan: z.string().min(1, "Satuan wajib diisi"),
});

export const saleItemSchema = z.object({
  product_id: z.number().min(1, "Pilih produk"),
  jumlah: z.number().min(1, "Jumlah minimal 1"),
  harga_jual: z.number().min(0, "Harga tidak valid"),
});

export const saleSchema = z.object({
  tanggal_penjualan: z.string().min(1, "Tanggal wajib diisi"),
  catatan: z.string().optional(),
  items: z.array(saleItemSchema).min(1, "Minimal 1 item"),
});

export const shipmentItemSchema = z.object({
  product_id: z.number().min(1, "Pilih produk"),
  jumlah_dikirim: z.number().min(1, "Jumlah minimal 1"),
});

export const shipmentSchema = z.object({
  ruko_id: z.number().min(1, "Pilih ruko tujuan"),
  tanggal_pengiriman: z.string().min(1, "Tanggal wajib diisi"),
  catatan: z.string().optional(),
  items: z.array(shipmentItemSchema).min(1, "Minimal 1 item"),
});
