"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { FixedSizeList as List } from "react-window";
import type {
  ProductVariant,
  VariantType,
  VariantCombination,
} from "@/types/product";

interface VariantTableProps {
  variants: ProductVariant[];
  availableVariantTypes: VariantType[];
  selectedVariants: string[];
  onSelectionChange: (selected: string[]) => void;
  onVariantUpdate: (variant_id: string, field: string, value: any) => void;
  getVariantDisplayName: (combination: VariantCombination[]) => string;
  errors: Record<string, string>;
}

export default function VariantTable({
  variants,
  availableVariantTypes,
  selectedVariants,
  onSelectionChange,
  onVariantUpdate,
  getVariantDisplayName,
  errors,
}: VariantTableProps) {
  const [editingCell, setEditingCell] = useState<string | null>(null);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectionChange(variants.map((v) => v.id));
    } else {
      onSelectionChange([]);
    }
  };

  const handleSelectVariant = (variant_id: string, checked: boolean) => {
    if (checked) {
      onSelectionChange([...selectedVariants, variant_id]);
    } else {
      onSelectionChange(selectedVariants.filter((_id) => _id !== variant_id));
    }
  };

  const handleCellEdit = (variant_id: string, field: string, value: string) => {
    let parsedValue: any = value;

    if (field === "price" || field === "comparePrice") {
      parsedValue = Number.parseFloat(value) || 0;
    } else if (field === "inventory") {
      parsedValue = Number.parseInt(value) || 0;
    }

    onVariantUpdate(variant_id, field, parsedValue);
    setEditingCell(null);
  };

  const VariantRow = ({ index, style }: { index: number; style: any }) => {
    const variant = variants[index];
    const isSelected = selectedVariants.includes(variant.id);

    // Generate a unique key for this row based on variant id and index
    const rowKey = `variant-row-${variant.id}-${index}`;

    return (
      <div
        key={rowKey}
        style={style}
        className="flex items-center border-b border-gray-200 hover:bg-gray-50"
        data-variant-id={variant.id}
      >
        <div className="w-10 sm:w-12 flex items-center justify-center p-1 sm:p-2">
          <Checkbox
            checked={isSelected}
            onCheckedChange={(checked) =>
              handleSelectVariant(variant.id, checked as boolean)
            }
          />
        </div>

        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4 p-2">
          {/* Variant Name & SKU */}
          <div className="min-w-0 col-span-2 sm:col-span-1">
            <p className="font-medium text-xs sm:text-sm truncate">
              {getVariantDisplayName(variant.variantCombination)}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {variant.sku}
            </p>
          </div>

          {/* Price */}
          <div className="min-w-0">
            {editingCell === `${variant.id}-price` ? (
              <Input
                type="number"
                step="0.01"
                min="0"
                value={variant.price || ""}
                onChange={(e) =>
                  onVariantUpdate(variant.id, "price", Number.parseFloat(e.target.value) || 0)
                }
                onBlur={() => setEditingCell(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setEditingCell(null);
                  }
                }}
                className="h-8 text-xs sm:text-sm"
                autoFocus
              />
            ) : (
              <div
                className="cursor-pointer p-1 rounded hover:bg-gray-100 text-xs sm:text-sm"
                onClick={() => setEditingCell(`${variant.id}-price`)}
              >
                ${variant.price?.toFixed(2) || "0.00"}
              </div>
            )}
            {errors[`${variant.id}-price`] && (
              <p className="text-xs text-red-500 mt-1">{errors[`${variant.id}-price`]}</p>
            )}
          </div>

          {/* Compare Price */}
          <div className="min-w-0">
            {editingCell === `${variant.id}-comparePrice` ? (
              <Input
                type="number"
                step="0.01"
                min="0"
                value={variant.comparePrice || ""}
                onChange={(e) =>
                  onVariantUpdate(variant.id, "comparePrice", Number.parseFloat(e.target.value) || 0)
                }
                onBlur={() => setEditingCell(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setEditingCell(null);
                  }
                }}
                className="h-8 text-xs sm:text-sm"
                autoFocus
              />
            ) : (
              <div
                className="cursor-pointer p-1 rounded hover:bg-gray-100 text-xs sm:text-sm"
                onClick={() => setEditingCell(`${variant.id}-comparePrice`)}
              >
                ${variant.comparePrice?.toFixed(2) || "0.00"}
              </div>
            )}
          </div>

          {/* Inventory */}
          <div className="min-w-0">
            {editingCell === `${variant.id}-inventory` ? (
              <Input
                type="number"
                min="0"
                value={variant.inventory || ""}
                onChange={(e) =>
                  onVariantUpdate(variant.id, "inventory", Number.parseInt(e.target.value) || 0)
                }
                onBlur={() => setEditingCell(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setEditingCell(null);
                  }
                }}
                className="h-8 text-xs sm:text-sm"
                autoFocus
              />
            ) : (
              <div
                className="cursor-pointer p-1 rounded hover:bg-gray-100 text-xs sm:text-sm"
                onClick={() => setEditingCell(`${variant.id}-inventory`)}
              >
                {variant.inventory || 0}
              </div>
            )}
            {errors[`${variant.id}-inventory`] && (
              <p className="text-xs text-red-500 mt-1">{errors[`${variant.id}-inventory`]}</p>
            )}
          </div>

          {/* SKU */}
          <div className="min-w-0 hidden lg:block">
            {editingCell === `${variant.id}-sku` ? (
              <Input
                value={variant.sku || ""}
                onChange={(e) =>
                  onVariantUpdate(variant.id, "sku", e.target.value)
                }
                onBlur={() => setEditingCell(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setEditingCell(null);
                  }
                }}
                className="h-8 text-xs sm:text-sm"
                autoFocus
              />
            ) : (
              <div
                className="cursor-pointer p-1 rounded hover:bg-gray-100 text-xs sm:text-sm truncate"
                onClick={() => setEditingCell(`${variant.id}-sku`)}
              >
                {variant.sku || "N/A"}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <Card>
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-center border-b border-gray-200 bg-gray-50">
          <div className="w-10 sm:w-12 flex items-center justify-center p-1 sm:p-2">
            <Checkbox
              checked={selectedVariants.length === variants.length && variants.length > 0}
              onCheckedChange={handleSelectAll}
            />
          </div>

          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4 p-2">
            <div className="col-span-2 sm:col-span-1">
              <p className="font-medium text-xs sm:text-sm text-gray-700">Variant</p>
            </div>
            <div>
              <p className="font-medium text-xs sm:text-sm text-gray-700">Price</p>
            </div>
            <div>
              <p className="font-medium text-xs sm:text-sm text-gray-700">Compare</p>
            </div>
            <div>
              <p className="font-medium text-xs sm:text-sm text-gray-700">Stock</p>
            </div>
            <div className="hidden lg:block">
              <p className="font-medium text-xs sm:text-sm text-gray-700">SKU</p>
            </div>
          </div>
        </div>

        {/* Variant List */}
        <div className="max-h-96 overflow-y-auto">
          {variants.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-500 text-sm">No variants created yet.</p>
              <p className="text-gray-400 text-xs mt-1">Select variant types to generate variants.</p>
            </div>
          ) : (
            <List
              height={Math.min(variants.length * 60, 384)} // 60px per row, max 384px (6 rows)
              itemCount={variants.length}
              itemSize={60}
              width="100%"
            >
              {VariantRow}
            </List>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
