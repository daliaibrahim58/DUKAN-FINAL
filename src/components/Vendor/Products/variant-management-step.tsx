"use client";

import type React from "react";

import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Search,
  Filter,
  Download,
  AlertTriangle,
} from "lucide-react";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import VariantTable from "./variant-table";
import BulkEditDialog from "./bulk-edit-dialog";
import type {
  ProductVariant,
  VariantCombination,
  SelectedVariantType,
  VariantManagementFormData,
  VariantManagementType,
  VariantManagementVariant,
  VariantType,
} from "@/types/product";
import { useVariantKeys } from "@/hooks/use-variant-keys";
import { FormStep, useProductForm } from "@/context/product-form-context";
import { generateVariantKey } from "@/utils/variant-key-generator";

export default function VariantManagementStep() {
  const {
    formData,
    availableVariantTypes,
    variantAvailability,
    updateVariant,
    setVariants,
    updateMultipleVariants,
    updateBaseProductInfo,
    goToStep,
    validateCurrentStep,
    validationErrors,
    setAvailableVariantTypes,
  } = useProductForm();

  // Type assertion to use our custom interface
  const typedFormData = formData as VariantManagementFormData;
  const typedAvailableVariantTypes = availableVariantTypes as unknown as VariantManagementType[];

  // Initialize state from context data
  const [selectedVariantTypes, setSelectedVariantTypes] = useState<
    SelectedVariantType[]
  >(() => {
    // Restore selected variant types from existing variants
    if (typedFormData.variants && typedFormData.variants.length > 0) {
      const existingTypes = new Map<string, Set<string>>();

      typedFormData.variants.forEach((variant) => {
        variant.variantCombination.forEach((combo) => {
          if (!existingTypes.has(combo.variantTypeId)) {
            existingTypes.set(combo.variantTypeId, new Set());
          }
          existingTypes.get(combo.variantTypeId)!.add(combo.variantValueId);
        });
      });

      return Array.from(existingTypes.entries()).map(([typeId, valueIds]) => ({
        typeId,
        selectedValueIds: Array.from(valueIds),
      }));
    }
    return [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [showBulkEdit, setShowBulkEdit] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Use context variants directly instead of local state
  const variants = typedFormData.variants || [];

  // Use the variant keys hook for efficient key management
  const { variantKeys, hasUniqueKeys, getKeyForVariant } =
    useVariantKeys(variants as unknown as ProductVariant[]);

  // Log warning if keys are not unique (for debugging)
  useEffect(() => {
    if (!hasUniqueKeys && variants.length > 0) {
      console.warn(
        "Duplicate variant keys detected. This may cause React rendering issues."
      );
    }
  }, [hasUniqueKeys, variants.length]);

  // Initialize variant types from context
  useEffect(() => {
    if (typedAvailableVariantTypes.length > 0 && !isInitialized) {
      setIsInitialized(true);
    }
  }, [typedAvailableVariantTypes, isInitialized]);

  // Generate variants when selected types change
  useEffect(() => {
    if (selectedVariantTypes.length > 0) {
      generateVariants();
    } else {
      // Clear variants if no types selected
      setVariants([]);
    }
  }, [selectedVariantTypes]);

  const isVariantTypeSelected = (typeId: string): boolean => {
    return selectedVariantTypes.some((svt) => svt.typeId === typeId);
  };

  const getSelectedVariantType = (typeId: string): SelectedVariantType | undefined => {
    return selectedVariantTypes.find((svt) => svt.typeId === typeId);
  };

  const getSelectedValuesCount = (typeId: string): number => {
    const selectedType = getSelectedVariantType(typeId);
    return selectedType?.selectedValueIds.length || 0;
  };

  const generateVariants = () => {
    // Get all selected variant types that have at least one value selected
    const validSelectedTypes = selectedVariantTypes.filter(
      (svt) => svt.selectedValueIds.length > 0
    );

    if (validSelectedTypes.length === 0) {
      setVariants([]);
      return;
    }

    // Generate all possible combinations
    const generateCombinations = (
      types: SelectedVariantType[],
      currentCombination: VariantCombination[] = [],
      typeIndex: number = 0
    ): VariantCombination[][] => {
      if (typeIndex >= types.length) {
        return [currentCombination];
      }

      const currentType = types[typeIndex];
      const combinations: VariantCombination[][] = [];

      for (const valueId of currentType.selectedValueIds) {
        const newCombination = [
          ...currentCombination,
          {
            variantTypeId: currentType.typeId,
            variantValueId: valueId,
          },
        ];
        combinations.push(
          ...generateCombinations(types, newCombination, typeIndex + 1)
        );
      }

      return combinations;
    };

    const allCombinations = generateCombinations(validSelectedTypes);

    // Convert combinations to variants
    const newVariants = allCombinations.map((combination) => {
      const uniqueKey = generateVariantKey(combination);

      // Try to find existing variant with same combination
      const existingVariant = variants.find((v) => {
        if (v.variantCombination.length !== combination.length) return false;
        return v.variantCombination.every((vc) =>
          combination.some(
            (c) =>
              c.variantTypeId === vc.variantTypeId &&
              c.variantValueId === vc.variantValueId
          )
        );
      });

      if (existingVariant) {
        // Preserve existing variant data but ensure ID consistency
        return {
          ...existingVariant,
          _id: uniqueKey,
          variantCombination: combination, // Ensure combination is normalized
        };
      }

      const sku = generateSKU(combination);

      return {
        _id: uniqueKey,
        variantCombination: combination,
        sku,
        price: typedFormData.basePrice || 0,
        comparePrice: typedFormData.comparePrice || 0,
        costPrice: typedFormData.costPrice || 0,
        inventory: 0,
        barcode: "",
      };
    });

    // Update context with new variants (cast to expected type)
    setVariants(newVariants as unknown as ProductVariant[]);
  };

  const generateSKU = (combination: VariantCombination[]): string => {
    const skuParts = combination
      .sort((a, b) => a.variantTypeId.localeCompare(b.variantTypeId))
      .map((combo) => {
        const type = typedAvailableVariantTypes.find(
          (t) => t._id === combo.variantTypeId
        );
        const value = type?.values.find((v) => v._id === combo.variantValueId);
        return value?.value?.toUpperCase().replace(/\s+/g, "") || "VAR";
      });

    const productPrefix =
      formData.name.en?.substring(0, 3).toUpperCase().replace(/\s/g, "") ||
      "PRD";
    const timestamp = Date.now().toString().slice(-4);
    return `${productPrefix}-${skuParts.join("-")}-${timestamp}`;
  };

  const handleVariantTypeToggle = (typeId: string, checked: boolean) => {
    if (checked) {
      setSelectedVariantTypes((prev) => [
        ...prev,
        { typeId, selectedValueIds: [] },
      ]);
    } else {
      setSelectedVariantTypes((prev) =>
        prev.filter((svt) => svt.typeId !== typeId)
      );
    }
  };

  const handleValueToggle = (
    typeId: string,
    valueId: string,
    checked: boolean
  ) => {
    setSelectedVariantTypes((prev) =>
      prev.map((svt) => {
        if (svt.typeId === typeId) {
          if (checked) {
            return {
              ...svt,
              selectedValueIds: [...svt.selectedValueIds, valueId],
            };
          } else {
            return {
              ...svt,
              selectedValueIds: svt.selectedValueIds.filter(
                (id) => id !== valueId
              ),
            };
          }
        }
        return svt;
      })
    );
  };

  const handleVariantUpdate = (
    variantId: string,
    field: string,
    value: any
  ) => {
    updateVariant(variantId, { [field]: value });
  };

  const handleBulkUpdate = (
    variantIds: string[],
    updates: Partial<ProductVariant>
  ) => {
    updateMultipleVariants(variantIds, updates);
  };

  const getVariantDisplayName = (combination: VariantCombination[]): string => {
    return combination
      .map((combo) => {
        const type = typedAvailableVariantTypes.find(
          (t) => t._id === combo.variantTypeId
        );
        const value = type?.values.find((v) => v._id === combo.variantValueId);
        return value?.name || "Unknown";
      })
      .join(" / ");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateCurrentStep()) {
      goToStep(FormStep.REVIEW);
    }
  };

  const exportVariants = () => {
    const csvContent = [
      ["Variant", "SKU", "Price", "Compare Price", "Inventory"],
      ...variants.map((variant) => [
        getVariantDisplayName(variant.variantCombination),
        variant.sku || "",
        variant.price?.toString() || "0",
        variant.comparePrice?.toString() || "0",
        variant.inventory?.toString() || "0",
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "product-variants.csv";
    a.click();
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="configure" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="configure" className="text-xs sm:text-sm">Configure Variants</TabsTrigger>
          <TabsTrigger value="manage" className="text-xs sm:text-sm">
            Manage Variants ({variants.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="configure" className="space-y-6">
          {/* Variant Types Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Select Variant Types & Values</CardTitle>
              <p className="text-sm text-gray-600">
                Choose variant types and specific values. Unavailable
                combinations will be automatically excluded.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {typedAvailableVariantTypes.map((type, index) => (
                <div key={index} className="border rounded-lg p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`type-${type._id}`}
                        checked={isVariantTypeSelected(type._id)}
                        onCheckedChange={(checked) =>
                          handleVariantTypeToggle(type._id, checked as boolean)
                        }
                      />
                      <Label
                        htmlFor={`type-${type._id}`}
                        className="font-medium text-sm sm:text-base"
                      >
                        {type.name}
                      </Label>
                      {isVariantTypeSelected(type._id) && (
                        <Badge variant="secondary" className="text-xs">
                          {getSelectedValuesCount(type._id)} of{" "}
                          {type.values.length} selected
                        </Badge>
                      )}
                    </div>
                  </div>

                  {isVariantTypeSelected(type._id) && (
                    <Collapsible defaultOpen>
                      <CollapsibleContent className="space-y-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 ml-6">
                          {type.values.map((value, i) => {
                            const selectedType = getSelectedVariantType(
                              type._id
                            );
                            const isSelected =
                              selectedType?.selectedValueIds.includes(
                                value._id
                              ) || false;

                            return (
                              <div
                                key={i}
                                className="flex items-center space-x-2"
                              >
                                <Checkbox
                                  id={`value-${value._id}`}
                                  checked={isSelected}
                                  onCheckedChange={(checked) =>
                                    handleValueToggle(
                                      type._id,
                                      value._id,
                                      checked as boolean
                                    )
                                  }
                                />
                                <Label
                                  htmlFor={`value-${value._id}`}
                                  className="text-xs sm:text-sm"
                                >
                                  {value.name}
                                </Label>
                              </div>
                            );
                          })}
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  )}
                </div>
              ))}

              {validationErrors.variantTypes && (
                <p className="text-sm text-red-500">
                  {validationErrors.variantTypes}
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="manage" className="space-y-6">
          {/* Variant Management */}
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle className="text-lg sm:text-xl">Manage Variants</CardTitle>
                  <p className="text-sm text-gray-600">
                    Edit individual variant details or use bulk operations
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={exportVariants}
                    disabled={variants.length === 0}
                    className="text-xs sm:text-sm"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export CSV
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowBulkEdit(true)}
                    disabled={selectedVariants.length === 0}
                    className="text-xs sm:text-sm"
                  >
                    Bulk Edit ({selectedVariants.length})
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {variants.length === 0 ? (
                <div className="text-center py-8">
                  <AlertTriangle className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Variants Created</h3>
                  <p className="text-gray-500 text-sm">
                    Go to the "Configure Variants" tab to select variant types and values.
                  </p>
                </div>
              ) : (
                <VariantTable
                  variants={variants as unknown as ProductVariant[]}
                  availableVariantTypes={typedAvailableVariantTypes as unknown as VariantType[]}
                  selectedVariants={selectedVariants}
                  onSelectionChange={setSelectedVariants}
                  onVariantUpdate={handleVariantUpdate}
                  getVariantDisplayName={getVariantDisplayName}
                  errors={validationErrors}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <Button
          variant="outline"
          onClick={() => goToStep(FormStep.PRODUCT_INFO)}
          className="w-full sm:w-auto"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Product Info
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={variants.length === 0}
          className="w-full sm:w-auto"
        >
          Continue to Review
        </Button>
      </div>

      {/* Bulk Edit Dialog */}
      <BulkEditDialog
        open={showBulkEdit}
        onOpenChange={setShowBulkEdit}
        selectedVariants={selectedVariants}
        onBulkUpdate={handleBulkUpdate}
      />
    </div>
  );
}
