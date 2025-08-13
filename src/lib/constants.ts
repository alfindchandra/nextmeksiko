export const USER_ROLES = {
  ADMIN_PUSAT: "admin_pusat",
  ADMIN_RUKO: "admin_ruko",
} as const;

export const SALE_STATUS = {
  SELESAI: "selesai",
  DIBATALKAN: "dibatalkan",
} as const;

export const SHIPMENT_STATUS = {
  DALAM_PERJALANAN: "dalam_perjalanan",
  SELESAI: "selesai",
  DIBATALKAN: "dibatalkan",
} as const;

export const STOCK_STATUS = {
  AMAN: "aman",
  MENIPIS: "menipis",
  HABIS: "habis",
} as const;

export const TRANSACTION_TYPES = {
  MASUK: "masuk",
  KELUAR: "keluar",
  TRANSFER: "transfer",
  PENJUALAN: "penjualan",
} as const;
