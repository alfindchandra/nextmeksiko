"use client";

import React, { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { useInventory } from "@/hooks/useInventory";
import { useSales } from "@/hooks/useSales";
import { formatCurrency } from "@/lib/utils";
import { toast } from "react-toastify";
import { X, Plus } from "lucide-react";

const saleItemSchema = z.object({
  product_id: z.number().min(1, "Pilih produk"),
  jumlah: z.number().min(1, "Jumlah minimal 1"),
  harga_jual: z.number().min(0, "Harga tidak valid"),
});

const saleSchema = z.object({
  tanggal_penjualan: z.string().min(1, "Tanggal wajib diisi"),
  catatan: z.string().optional(),
  items: z.array(saleItemSchema).min(1, "Minimal 1 item"),
});

type SaleFormData = z.infer<typeof saleSchema>;

interface SalesFormProps {
  onSuccess?: () => void;
}

export const SalesForm: React.FC<SalesFormProps> = ({ onSuccess }) => {
  const { products } = useInventory();
  const { createSale } = useSales();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SaleFormData>({
    resolver: zodResolver(saleSchema),
    defaultValues: {
      tanggal_penjualan: new Date().toISOString().split("T")[0],
      items: [{ product_id: 0, jumlah: 1, harga_jual: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const watchedItems = watch("items");

  const onSubmit = async (data: SaleFormData) => {
    try {
      await createSale(data);
      toast.success("Penjualan berhasil dicatat!");
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal mencatat penjualan");
    }
  };

  const calculateTotal = () => {
    return watchedItems.reduce((total, item) => {
      return total + item.jumlah * item.harga_jual;
    }, 0);
  };

  return (
    <Card>
      <CardHeader>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          Pencatatan Penjualan
        </h3>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Tanggal Penjualan"
              type="date"
              {...register("tanggal_penjualan")}
              error={errors.tanggal_penjualan?.message}
            />
            <Input label="Catatan (Opsional)" {...register("catatan")} />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-md font-medium text-gray-900 dark:text-white">
                Item Penjualan
              </h4>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  append({ product_id: 0, jumlah: 1, harga_jual: 0 })
                }
              >
                <Plus className="h-4 w-4 mr-2" />
                Tambah Item
              </Button>
            </div>

            {fields.map((field, index) => (
              <div
                key={field.id}
                className="flex items-start space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
              >
                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Produk
                    </label>
                    <select
                      {...register(`items.${index}.product_id`, {
                        valueAsNumber: true,
                      })}
                      className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                    >
                      <option value={0}>Pilih Produk</option>
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.nama_barang} -{" "}
                          {formatCurrency(product.harga_jual)}
                        </option>
                      ))}
                    </select>
                    {errors.items?.[index]?.product_id && (
                      <p className="text-sm text-red-600 mt-1">
                        {errors.items[index]?.product_id?.message}
                      </p>
                    )}
                  </div>

                  <Input
                    label="Jumlah"
                    type="number"
                    min="1"
                    {...register(`items.${index}.jumlah`, {
                      valueAsNumber: true,
                    })}
                    error={errors.items?.[index]?.jumlah?.message}
                  />

                  <Input
                    label="Harga Jual"
                    type="number"
                    min="0"
                    step="0.01"
                    {...register(`items.${index}.harga_jual`, {
                      valueAsNumber: true,
                    })}
                    error={errors.items?.[index]?.harga_jual?.message}
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Subtotal
                    </label>
                    <div className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-sm">
                      {formatCurrency(
                        watchedItems[index]?.jumlah *
                          watchedItems[index]?.harga_jual || 0
                      )}
                    </div>
                  </div>
                </div>

                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => remove(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}

            {errors.items && (
              <p className="text-sm text-red-600">{errors.items.message}</p>
            )}
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-medium text-gray-900 dark:text-white">
                Total: {formatCurrency(calculateTotal())}
              </span>
            </div>

            <div className="flex justify-end space-x-3">
              <Button type="submit" isLoading={isSubmitting}>
                Simpan Penjualan
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
