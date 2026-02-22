"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Upload, X, Plus, AlertCircle } from "lucide-react"
import { FormStep, useProductForm } from "@/context/product-form-context"
import type { MultiLanguageFieldType } from "@/types/product"
import SelectFormEle from "@/components/form/select-form-element"
import { useGetAllCategoriesQuery } from "@/redux/features/categoryApi"
import { useGetAllBrandsQuery } from "@/redux/features/brands/brandsApi"
import { useParams } from "next/navigation"
import { useLocale } from "next-intl"

export default function ProductInfoStep() {
  const { formData, updateBaseProductInfo, validateCurrentStep, goToStep, validationErrors } = useProductForm()
  const params = useParams();
  const vendorId = params?.id as string || ""
  const { data: categoriesData } = useGetAllCategoriesQuery()
  const { data: brandsData } = useGetAllBrandsQuery()
  const locale = useLocale() 
  const [localData, setLocalData] = useState({
    name: formData.name || { en: "", ar: "" },
    description: formData.description || { en: "", ar: "" },
    vendorId: formData.vendorId || "",
    categoryId: formData.categoryId || "",
    brandId: formData.brandId || "",
    basePrice: formData.basePrice || 0,
    comparePrice: formData.comparePrice || 0,
    costPrice: formData.costPrice || 0,
    images: formData.images || [],
    tags: formData.tags || [],
    metaTitle: formData.metaTitle || "",
    metaDescription: formData.metaDescription || "",
    hasVariants: formData.hasVariants || false,
  })

  const [newTag, setNewTag] = useState("")
  const [imageUploadError, setImageUploadError] = useState<string>("")

  // Sync local state with context when formData changes
  useEffect(() => {
    setLocalData({
      name: formData.name || { en: "", ar: "" },
      description: formData.description || { en: "", ar: "" },
      vendorId: vendorId || formData.vendorId || "",
      categoryId: formData.categoryId || "",
      brandId: formData.brandId || "",
      basePrice: formData.basePrice || 0,
      comparePrice: formData.comparePrice || 0,
      costPrice: formData.costPrice || 0,
      images: formData.images || [],
      tags: formData.tags || [],
      metaTitle: formData.metaTitle || "",
      metaDescription: formData.metaDescription || "",
      hasVariants: formData.hasVariants || false,
    })
    // Only update if vendorId is not already set
    if (vendorId && formData.vendorId !== vendorId) {
      updateBaseProductInfo({ vendorId });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData, vendorId]);

  const handleInputChange = (field: string, value: any) => {
    const updatedData = { ...localData, [field]: value }
    setLocalData(updatedData)
    updateBaseProductInfo({ [field]: value })
  }

  const handleMultiLanguageChange = (field: keyof MultiLanguageFieldType, value: string) => {
    const updatedName = { ...localData.name, [field]: value }
    setLocalData((prev) => ({ ...prev, name: updatedName }))
    updateBaseProductInfo({ name: updatedName })
  }

  const handleMultiLanguageDescriptionChange = (field: keyof MultiLanguageFieldType, value: string) => {
    const updatedDescription = { ...localData.description, [field]: value }
    setLocalData((prev) => ({ ...prev, description: updatedDescription }))
    updateBaseProductInfo({ description: updatedDescription })
  }

  const validateImageFile = (file: File): string | null => {
    // Check file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]
    if (!allowedTypes.includes(file.type)) {
      return `File "${file.name}" is not a supported image format. Please use JPEG, PNG, GIF, or WebP.`
    }

    // Check file size (10MB limit)
    const maxSize = 10 * 1024 * 1024 // 10MB in bytes
    if (file.size > maxSize) {
      return `File "${file.name}" is too large. Maximum size is 10MB.`
    }

    // Check if file is actually an image by trying to create an object URL
    try {
      const url = URL.createObjectURL(file)
      URL.revokeObjectURL(url) // Clean up immediately
      return null
    } catch (error) {
      return `File "${file.name}" appears to be corrupted or invalid.`
    }
  }

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    setImageUploadError("")
    const validImages = []
    const errors = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const validationError = validateImageFile(file)

      if (validationError) {
        errors.push(validationError)
        continue
      }

      try {
        // Create object URL for preview
        const url = URL.createObjectURL(file)

        // Create a new File object to ensure it's properly formatted
        const processedFile = new File([file], file.name, {
          type: file.type,
          lastModified: file.lastModified,
        })

        const imageData = {
          id: `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          file: processedFile,
          url: url,
          name: file.name,
          size: file.size,
          type: file.type,
        }

        validImages.push(imageData)
      } catch (error) {
        errors.push(
          `Failed to process file "${file.name}": ${error instanceof Error ? error.message : "Unknown error"}`,
        )
      }
    }

    if (errors.length > 0) {
      setImageUploadError(errors.join("\n"))
    }

    if (validImages.length > 0) {
      const updatedImages = [...localData.images, ...validImages]
      setLocalData((prev) => ({ ...prev, images: updatedImages }))
      updateBaseProductInfo({ images: updatedImages })

      console.log(
        "Images uploaded successfully:",
        validImages.map((img) => ({
          name: img.name,
          size: img.size,
          type: img.type,
          hasFile: img.file instanceof File,
        })),
      )
    }

    // Reset the input
    event.target.value = ""
  }

  const removeImage = (imageId: string) => {
    const imageToRemove = localData.images.find((img) => img.id === imageId)
    if (imageToRemove && imageToRemove.url) {
      // Clean up object URL to prevent memory leaks
      URL.revokeObjectURL(imageToRemove.url)
    }

    const updatedImages = localData.images.filter((img) => img.id !== imageId)
    setLocalData((prev) => ({ ...prev, images: updatedImages }))
    updateBaseProductInfo({ images: updatedImages })
  }

  const addTag = () => {
    if (newTag.trim() && !localData.tags.includes(newTag.trim())) {
      const updatedTags = [...localData.tags, newTag.trim()]
      setLocalData((prev) => ({ ...prev, tags: updatedTags }))
      updateBaseProductInfo({ tags: updatedTags })
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    const updatedTags = localData.tags.filter((tag) => tag !== tagToRemove)
    setLocalData((prev) => ({ ...prev, tags: updatedTags }))
    updateBaseProductInfo({ tags: updatedTags })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Debug: Log current image state
    console.log(
      "Form submission - Current images:",
      localData.images.map((img) => ({
        id: img.id,
        name: img.name,
        hasFile: img.file instanceof File,
        fileSize: img.file?.size,
        fileType: img.file?.type,
      })),
    )

    if (validateCurrentStep()) {
      if (localData.hasVariants) {
        goToStep(FormStep.VARIANT_MANAGEMENT)
      } else {
        goToStep(FormStep.REVIEW)
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Category and Brand Selects at the top of the form */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <Label htmlFor="categoryId">Category</Label>
          <select
            id="categoryId"
            value={localData.categoryId}
            onChange={e => handleInputChange('categoryId', e.target.value)}
            className="w-full border rounded px-3 py-2 text-sm bg-background mt-1"
          >
            <option value="">Select category</option>
            {(categoriesData?.data?.categories || []).map((cat: any) => (
              <option key={cat._id} value={cat._id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="brandId">Brand</Label>
          <select
            id="brandId"
            value={localData.brandId}
            onChange={e => handleInputChange('brandId', e.target.value)}
            className="w-full border rounded px-3 py-2 text-sm bg-background mt-1"
          >
            <option value="">Select brand</option>
            {(brandsData?.data?.brands || []).map((brand: any) => (
              <option key={brand._id} value={brand._id}>{brand.name}</option>
            ))}
          </select>
        </div>
      </div>
      
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Label>Product Name *</Label>
            <div className="space-y-3">
              <div>
                <Label htmlFor="name-en" className="text-sm text-gray-600">
                  English
                </Label>
                <Input
                  id="name-en"
                  value={localData.name.en}
                  onChange={(e) => handleMultiLanguageChange("en", e.target.value)}
                  placeholder="Enter English product name"
                  className={validationErrors.nameEn ? "border-red-500" : ""}
                />
                {validationErrors.nameEn && <p className="text-sm text-red-500 mt-1">{validationErrors.nameEn}</p>}
              </div>
              <div>
                <Label htmlFor="name-ar" className="text-sm text-gray-600">
                  Arabic
                </Label>
                <Input
                  id="name-ar"
                  value={localData.name.ar}
                  onChange={(e) => handleMultiLanguageChange("ar", e.target.value)}
                  placeholder="أدخل اسم المنتج بالعربية"
                  dir="rtl"
                  className={validationErrors.nameAr ? "border-red-500" : ""}
                />
                {validationErrors.nameAr && <p className="text-sm text-red-500 mt-1">{validationErrors.nameAr}</p>}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label>Product Description</Label>
            <div className="space-y-3">
              <div>
                <Label htmlFor="description-en" className="text-sm text-gray-600">
                  English
                </Label>
                <Textarea
                  id="description-en"
                  value={localData.description?.en || ""}
                  onChange={(e) => handleMultiLanguageDescriptionChange("en", e.target.value)}
                  placeholder="Enter English product description"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="description-ar" className="text-sm text-gray-600">
                  Arabic
                </Label>
                <Textarea
                  id="description-ar"
                  value={localData.description?.ar || ""}
                  onChange={(e) => handleMultiLanguageDescriptionChange("ar", e.target.value)}
                  placeholder="أدخل وصف المنتج بالعربية"
                  dir="rtl"
                  rows={3}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing */}
      <Card>
        <CardHeader>
          <CardTitle>Pricing & Variants</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch
              id="hasVariants"
              checked={localData.hasVariants}
              onCheckedChange={(checked: boolean) => handleInputChange("hasVariants", checked)}
            />
            <Label htmlFor="hasVariants">This product has variants</Label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="basePrice">Base Price {!localData.hasVariants && "*"}</Label>
              <Input
                id="basePrice"
                type="number"
                step="0.01"
                min="0"
                value={localData.basePrice}
                onChange={(e) => handleInputChange("basePrice", Number.parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                className={validationErrors.basePrice ? "border-red-500" : ""}
              />
              {validationErrors.basePrice && (
                <p className="text-sm text-red-500 mt-1">{validationErrors.basePrice}</p>
              )}
            </div>

            <div>
              <Label htmlFor="comparePrice">Compare Price</Label>
              <Input
                id="comparePrice"
                type="number"
                step="0.01"
                min="0"
                value={localData.comparePrice}
                onChange={(e) => handleInputChange("comparePrice", Number.parseFloat(e.target.value) || 0)}
                placeholder="0.00"
              />
            </div>

            <div>
              <Label htmlFor="costPrice">Cost Price</Label>
              <Input
                id="costPrice"
                type="number"
                step="0.01"
                min="0"
                value={localData.costPrice}
                onChange={(e) => handleInputChange("costPrice", Number.parseFloat(e.target.value) || 0)}
                placeholder="0.00"
              />
            </div>
          </div>

          {localData.hasVariants && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                Individual variant pricing will be configured in the next step. Base price will be used as default.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Images */}
      <Card>
        <CardHeader>
          <CardTitle>Product Images *</CardTitle>
          <p className="text-sm text-gray-600">
            Upload high-quality images of your product. Supported formats: JPEG, PNG, GIF, WebP (max 10MB each)
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-gray-400 transition-colors">
              <input
                type="file"
                multiple
                accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer">
                <Upload className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">Click to upload images or drag and drop</p>
                <p className="text-xs text-gray-400 mt-1">JPEG, PNG, GIF, WebP up to 10MB each</p>
              </label>
            </div>

            {/* Image Upload Error */}
            {imageUploadError && (
              <div className="flex items-start space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-red-800 mb-1">Image Upload Error</h4>
                  <pre className="text-sm text-red-700 whitespace-pre-wrap">{imageUploadError}</pre>
                </div>
              </div>
            )}

            {/* Validation Error */}
            {validationErrors.images && <p className="text-sm text-red-500 mt-1">{validationErrors.images}</p>}

            {localData.images.length > 0 && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h4 className="font-medium text-gray-900">Uploaded Images ({localData.images.length})</h4>
                  <p className="text-sm text-gray-500">
                    Total size:{" "}
                    {(localData.images.reduce((sum, img) => sum + (img.size || 0), 0) / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                  {localData.images.map((image, index) => (
                    <div key={image.id} className="relative group">
                      <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden border">
                        <img
                          src={image.url || "/placeholder.svg"}
                          alt={image.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            console.error("Image load error:", image.name)
                            e.currentTarget.src = "/placeholder.svg"
                          }}
                        />
                      </div>

                      {/* Image Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-2 rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="text-xs truncate">{image.name}</p>
                        <p className="text-xs text-gray-300">
                          {image.size ? `${(image.size / 1024).toFixed(1)} KB` : "Unknown size"}
                        </p>
                      </div>

                      {/* Primary Image Badge */}
                      {index === 0 && (
                        <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                          Primary
                        </div>
                      )}

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => removeImage(image.id)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                        title="Remove image"
                      >
                        <X className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tags and SEO */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Tags</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add a tag"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                className="flex-1"
              />
              <Button type="button" onClick={addTag} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {localData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {localData.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="cursor-pointer" onClick={() => removeTag(tag)}>
                    {tag} <X className="w-3 h-3 ml-1" />
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SEO Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="metaTitle">Meta Title</Label>
              <Input
                id="metaTitle"
                value={localData.metaTitle}
                onChange={(e) => handleInputChange("metaTitle", e.target.value)}
                placeholder="SEO meta title"
              />
            </div>

            <div>
              <Label htmlFor="metaDescription">Meta Description</Label>
              <Textarea
                id="metaDescription"
                value={localData.metaDescription}
                onChange={(e) => handleInputChange("metaDescription", e.target.value)}
                placeholder="SEO meta description"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          {localData.hasVariants ? "Continue to Variants" : "Continue to Review"}
        </Button>
      </div>
    </form>
  )
}
