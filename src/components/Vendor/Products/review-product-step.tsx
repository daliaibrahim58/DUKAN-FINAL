"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowLeft,
  Edit,
  Check,
  AlertCircle,
  Package,
  DollarSign,
  ImageIcon,
  Tag,
} from "lucide-react";
import {
  FormStep,
  useProductForm,
  convertFormDataForSubmission,
  createFormDataForSubmission,
} from "@/context/product-form-context";
import type { ReviewProductFormData } from "@/types/product";

export default function ReviewProductStep() {
  const {
    formData,
    availableVariantTypes,
    isSubmitting,
    validationErrors,
    goToStep,
    submitForm,
  } = useProductForm();

  // Type assertion to use our custom interface
  const typedFormData = formData as ReviewProductFormData;

  const [localValidationErrors, setLocalValidationErrors] = useState<string[]>(
    []
  );

  const getVariantDisplayName = (combination: Array<{variantTypeId: string; variantValueId: string}>): string => {
    return combination
      .map((combo) => {
        const type = availableVariantTypes.find(
          (t) => t.id === combo.variantTypeId
        );
        const value = type?.values.find((v) => v.id === combo.variantValueId);
        return `${type?.name}: ${value?.name}`;
      })
      .join(" / ");
  };

  const validateData = (): boolean => {
    const errors: string[] = [];

    // Basic validation
    if (!typedFormData.name?.en?.trim()) {
      errors.push("English product name is required");
    }
    if (!typedFormData.name?.ar?.trim()) {
      errors.push("Arabic product name is required");
    }
    if (!typedFormData.vendorId?.trim()) {
      errors.push("Vendor ID is required");
    }
    if (!typedFormData.categoryId?.trim()) {
      errors.push("Category ID is required");
    }
    if (!typedFormData.images || typedFormData.images.length === 0) {
      errors.push("At least one product image is required");
    }

    // Variant validation
    if (typedFormData.hasVariants) {
      if (!typedFormData.variants || typedFormData.variants.length === 0) {
        errors.push("Variants are required when product has variants");
      } else {
        typedFormData.variants.forEach((variant, index) => {
          if (variant.price < 0) {
            errors.push(`Variant ${index + 1}: Price cannot be negative`);
          }
          if (variant.inventory && variant.inventory < 0) {
            errors.push(`Variant ${index + 1}: Inventory cannot be negative`);
          }
        });
      }
    } else {
      if (typedFormData.basePrice <= 0) {
        errors.push("Base price must be greater than 0");
      }
    }

    setLocalValidationErrors(errors);
    return errors.length === 0;
  };

  const handleSubmit = async () => {
    if (!validateData()) {
      return;
    }

    try {
      // 1. Convert your formData to the DTO with File objects
      const submissionData = convertFormDataForSubmission(typedFormData);

      // 2. Create FormData for multipart/form-data
      const form = createFormDataForSubmission(submissionData);

      // 3. Submit using fetch (do NOT set Content-Type manually)
      const response = await fetch(
        "http://localhost:5000/api/v1/product/with-variants",
        {
          method: "POST",
          body: form,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit product");
      }
      const data = await response.json();
      console.log("Product submitted successfully:", data);
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  const handleBack = () => {
    if (typedFormData.hasVariants) {
      goToStep(FormStep.VARIANT_MANAGEMENT);
    } else {
      goToStep(FormStep.PRODUCT_INFO);
    }
  };

  const handleEdit = (step: FormStep) => {
    goToStep(step);
  };

  const formatPrice = (price?: number) => {
    return price ? `EGP ${price.toFixed(2)}` : "Not set";
  };

  const getVariantStats = () => {
    if (!typedFormData.variants || typedFormData.variants.length === 0) return null;

    const totalInventory = typedFormData.variants.reduce(
      (sum, v) => sum + (v.inventory || 0),
      0
    );
    const minPrice = Math.min(...typedFormData.variants.map((v) => v.price));
    const maxPrice = Math.max(...typedFormData.variants.map((v) => v.price));

    return {
      totalVariants: typedFormData.variants.length,
      totalInventory,
      priceRange:
        minPrice === maxPrice
          ? formatPrice(minPrice)
          : `${formatPrice(minPrice)} - ${formatPrice(maxPrice)}`,
    };
  };

  const variantStats = getVariantStats();
  const allValidationErrors = [
    ...localValidationErrors,
    ...Object.values(validationErrors),
  ];

  return (
    <div className="space-y-6">
      {/* Validation Errors */}
      {allValidationErrors.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800 mb-2">
                  Please fix the following issues:
                </h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-red-700">
                  {allValidationErrors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Product Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <Package className="w-5 h-5" />
            <CardTitle>Product Overview</CardTitle>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEdit(FormStep.PRODUCT_INFO)}
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Product Names */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                Product Name (English)
              </h4>
              <p className="text-gray-700">
                {typedFormData.name?.en || "Not provided"}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                Product Name (Arabic)
              </h4>
              <p className="text-gray-700" dir="rtl">
                {typedFormData.name?.ar || "غير محدد"}
              </p>
            </div>
          </div>

          {/* Descriptions */}
          {(typedFormData.description?.en || typedFormData.description?.ar) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  Description (English)
                </h4>
                <p className="text-gray-700 text-sm">
                  {typedFormData.description?.en || "Not provided"}
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  Description (Arabic)
                </h4>
                <p className="text-gray-700 text-sm" dir="rtl">
                  {typedFormData.description?.ar || "غير محدد"}
                </p>
              </div>
            </div>
          )}

          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Vendor ID</h4>
              <p className="text-gray-700">
                {typedFormData.vendorId || "Not provided"}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Category ID</h4>
              <p className="text-gray-700">
                {typedFormData.categoryId || "Not provided"}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Brand ID</h4>
              <p className="text-gray-700">
                {typedFormData.brandId || "Not provided"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing Information */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-5 h-5" />
            <CardTitle>Pricing & Inventory</CardTitle>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEdit(FormStep.PRODUCT_INFO)}
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Base Price</h4>
              <p className="text-gray-700">{formatPrice(typedFormData.basePrice)}</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Compare Price</h4>
              <p className="text-gray-700">
                {formatPrice(typedFormData.comparePrice)}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Cost Price</h4>
              <p className="text-gray-700">{formatPrice(typedFormData.costPrice)}</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Has Variants</h4>
              <Badge variant={typedFormData.hasVariants ? "default" : "secondary"}>
                {typedFormData.hasVariants ? "Yes" : "No"}
              </Badge>
            </div>
          </div>

          {/* Variant Summary */}
          {typedFormData.hasVariants && variantStats && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-3">
                Variant Summary
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-blue-700">Total Variants:</span>
                  <span className="ml-2 font-medium">
                    {variantStats.totalVariants}
                  </span>
                </div>
                <div>
                  <span className="text-blue-700">Price Range:</span>
                  <span className="ml-2 font-medium">
                    {variantStats.priceRange}
                  </span>
                </div>
                <div>
                  <span className="text-blue-700">Total Inventory:</span>
                  <span className="ml-2 font-medium">
                    {variantStats.totalInventory}
                  </span>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Product Images */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <ImageIcon className="w-5 h-5" />
            <CardTitle>
              Product Images ({typedFormData.images?.length || 0})
            </CardTitle>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEdit(FormStep.PRODUCT_INFO)}
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </CardHeader>
        <CardContent>
          {typedFormData.images && typedFormData.images.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {typedFormData.images.map((image) => (
                <div key={`review-image-${image.id}`} className="relative">
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={image.url || "/placeholder.svg"}
                      alt={`Product image ${image.id}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-2 left-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                    {typedFormData.images.findIndex((img) => img.id === image.id) +
                      1}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No images uploaded</p>
          )}
        </CardContent>
      </Card>

      {/* Tags and SEO */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <Tag className="w-5 h-5" />
            <CardTitle>Tags & SEO</CardTitle>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEdit(FormStep.PRODUCT_INFO)}
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Tags</h4>
            {typedFormData.tags && typedFormData.tags.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {typedFormData.tags.map((tag, index) => (
                  <Badge key={`review-tag-${tag}-${index}`} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No tags added</p>
            )}
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Meta Title</h4>
              <p className="text-gray-700 text-sm">
                {typedFormData.metaTitle || "Not provided"}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                Meta Description
              </h4>
              <p className="text-gray-700 text-sm">
                {typedFormData.metaDescription || "Not provided"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Variants Table */}
      {typedFormData.hasVariants &&
        typedFormData.variants &&
        typedFormData.variants.length > 0 && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>
                Product Variants ({typedFormData.variants.length})
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleEdit(FormStep.VARIANT_MANAGEMENT)}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Variants
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Variant</TableHead>
                      <TableHead>SKU</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Compare Price</TableHead>
                      <TableHead>Cost Price</TableHead>
                      <TableHead>Inventory</TableHead>
                      <TableHead>Barcode</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {typedFormData.variants.map((variant) => (
                      <TableRow key={`review-variant-${variant.id}`}>
                        <TableCell className="font-medium">
                          {getVariantDisplayName(variant.variantCombination)}
                        </TableCell>
                        <TableCell className="font-mono text-sm">
                          {variant.sku}
                        </TableCell>
                        <TableCell>{formatPrice(variant.price)}</TableCell>
                        <TableCell>
                          {formatPrice(variant.comparePrice)}
                        </TableCell>
                        <TableCell>{formatPrice(variant.costPrice)}</TableCell>
                        <TableCell>{variant.inventory || 0}</TableCell>
                        <TableCell className="font-mono text-sm">
                          {variant.barcode || "—"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Variant Statistics */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">
                    {typedFormData.variants.length}
                  </p>
                  <p className="text-sm text-gray-600">Total Variants</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">
                    {typedFormData.variants.reduce(
                      (sum, v) => sum + (v.inventory || 0),
                      0
                    )}
                  </p>
                  <p className="text-sm text-gray-600">Total Stock</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">
                    {typedFormData.variants.filter((v) => v.barcode).length}
                  </p>
                  <p className="text-sm text-gray-600">With Barcodes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

      {/* Final Review Summary */}
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Check className="w-5 h-5 text-green-600" />
            <CardTitle className="text-green-800">
              Ready for Submission
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-green-600" />
              <span>Product Information Complete</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-green-600" />
              <span>Images Uploaded ({typedFormData.images?.length || 0})</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-green-600" />
              <span>Pricing Configured</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-green-600" />
              <span>
                {typedFormData.hasVariants
                  ? `${typedFormData.variants?.length || 0} Variants`
                  : "Single Product"}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={handleBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to {typedFormData.hasVariants ? "Variants" : "Product Info"}
        </Button>
        <Button
          onClick={handleSubmit}
          size="lg"
          disabled={isSubmitting || allValidationErrors.length > 0}
          className="min-w-[200px]"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Submitting...
            </>
          ) : (
            <>
              <Check className="w-4 h-4 mr-2" />
              Submit Product
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
