"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import type { ProductVariant } from "@/types/product"

interface BulkEditDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedVariants: string[]
  onBulkUpdate: (variantIds: string[], updates: Partial<ProductVariant>) => void
}

export default function BulkEditDialog({ open, onOpenChange, selectedVariants, onBulkUpdate }: BulkEditDialogProps) {
  const [updates, setUpdates] = useState({
    price: "",
    comparePrice: "",
    costPrice: "",
    inventory: "",
    priceAdjustment: "",
    adjustmentType: "fixed" as "fixed" | "percentage",
  })

  const handleApply = () => {
    const bulkUpdates: Partial<ProductVariant> = {}

    if (updates.price) {
      bulkUpdates.price = Number.parseFloat(updates.price)
    }

    if (updates.comparePrice) {
      bulkUpdates.comparePrice = Number.parseFloat(updates.comparePrice)
    }

    if (updates.costPrice) {
      bulkUpdates.costPrice = Number.parseFloat(updates.costPrice)
    }

    if (updates.inventory) {
      bulkUpdates.inventory = Number.parseInt(updates.inventory)
    }

    onBulkUpdate(selectedVariants, bulkUpdates)
    onOpenChange(false)
    setUpdates({
      price: "",
      comparePrice: "",
      costPrice: "",
      inventory: "",
      priceAdjustment: "",
      adjustmentType: "fixed",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">Bulk Edit Variants ({selectedVariants.length} selected)</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="bulk-price" className="text-sm font-medium">Set Price</Label>
              <Input
                id="bulk-price"
                type="number"
                step="0.01"
                min="0"
                placeholder="Leave empty to keep current values"
                value={updates.price}
                onChange={(e) => setUpdates((prev) => ({ ...prev, price: e.target.value }))}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="bulk-compare-price" className="text-sm font-medium">Set Compare Price</Label>
              <Input
                id="bulk-compare-price"
                type="number"
                step="0.01"
                min="0"
                placeholder="Leave empty to keep current values"
                value={updates.comparePrice}
                onChange={(e) => setUpdates((prev) => ({ ...prev, comparePrice: e.target.value }))}
                className="mt-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="bulk-cost-price" className="text-sm font-medium">Set Cost Price</Label>
              <Input
                id="bulk-cost-price"
                type="number"
                step="0.01"
                min="0"
                placeholder="Leave empty to keep current values"
                value={updates.costPrice}
                onChange={(e) => setUpdates((prev) => ({ ...prev, costPrice: e.target.value }))}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="bulk-inventory" className="text-sm font-medium">Set Inventory</Label>
              <Input
                id="bulk-inventory"
                type="number"
                min="0"
                placeholder="Leave empty to keep current values"
                value={updates.inventory}
                onChange={(e) => setUpdates((prev) => ({ ...prev, inventory: e.target.value }))}
                className="mt-1"
              />
            </div>
          </div>

          <Separator />

          <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3">
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleApply}
              className="w-full sm:w-auto"
            >
              Apply Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
