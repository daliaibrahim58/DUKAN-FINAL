"use client"

import type React from "react"
import { createContext, useContext, useReducer, useCallback, useMemo } from "react"
import { z } from "zod"
import type { ProductVariant, VariantType, VariantAvailability } from "@/types/product"
import type { JSX } from "react/jsx-runtime"
import type { MultiLanguageFieldType } from "@/types/product"

// Zod Schema for validation (matching your provided schema)
const MultiLangSchema = z.object({
  en: z.string().min(1, "English name is required"),
  ar: z.string().min(1, "Arabic name is required"),
})

const VariantCombinationSchema = z.object({
  variantTypeId: z.string().min(1),
  variantValueId: z.string().min(1),
})

const ProductVariantSchema = z.object({
  barcode: z.string().optional(),
  price: z.coerce.number().min(0),
  comparePrice: z.coerce.number().min(0).optional(),
  costPrice: z.coerce.number().min(0).optional(),
  inventory: z.coerce.number().min(0).optional(),
  variantCombination: z.array(VariantCombinationSchema),
  image: z
    .custom<File>()
    .refine((file) => file instanceof File, {
      message: "Must be a valid image file",
    })
    .optional(),
})

export const CreateProductFormSchema = z
  .object({
    name: MultiLangSchema,
    description: MultiLangSchema.optional(),
    vendorId: z.string().min(1),
    categoryId: z.string().min(1),
    brandId: z.string().optional(),
    basePrice: z.coerce.number().min(0),
    comparePrice: z.coerce.number().min(0).optional(),
    costPrice: z.coerce.number().min(0).optional(),
    images: z
      .array(
        z.custom<File>().refine((file) => file instanceof File, {
          message: "Each image must be a valid file",
        }),
      )
      .min(1, "At least one image is required"),
    tags: z.array(z.string()).optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    hasVariants: z.boolean(),
    variantTypes: z.array(z.string()).optional(),
    variants: z.array(ProductVariantSchema).optional(),
  })
  .refine(
    (data) => {
      // If hasVariants is true, variants array must exist and have at least one variant
      if (data.hasVariants && (!data.variants || data.variants.length === 0)) {
        return false
      }
      return true
    },
    {
      message: "Variants are required if hasVariants is true",
      path: ["variants"],
    },
  )

// Form steps enum
export enum FormStep {
  PRODUCT_INFO = "product-info",
  VARIANT_MANAGEMENT = "variant-management",
  REVIEW = "review",
}

// Form state interface
interface FormState {
  currentStep: FormStep
  formData: ProductFormData
  availableVariantTypes: VariantType[]
  variantAvailability: VariantAvailability
  isSubmitting: boolean
  validationErrors: Record<string, string>
  isDirty: boolean
  lastSaved: Date | null
}

// Action types for the reducer
type FormAction =
  | { type: "SET_STEP"; payload: FormStep }
  | { type: "UPDATE_BASE_PRODUCT_INFO"; payload: Partial<ProductFormData> }
  | { type: "UPDATE_VARIANT"; payload: { variantId: string; data: Partial<ProductVariant> } }
  | { type: "ADD_VARIANT"; payload: ProductVariant }
  | { type: "REMOVE_VARIANT"; payload: string }
  | { type: "SET_VARIANTS"; payload: ProductVariant[] }
  | { type: "SET_AVAILABLE_VARIANT_TYPES"; payload: VariantType[] }
  | { type: "SET_VARIANT_AVAILABILITY"; payload: VariantAvailability }
  | { type: "SET_SUBMITTING"; payload: boolean }
  | { type: "SET_VALIDATION_ERRORS"; payload: Record<string, string> }
  | { type: "RESET_FORM" }
  | { type: "MARK_SAVED" }

// Initial state
const initialState: FormState = {
  currentStep: FormStep.PRODUCT_INFO,
  formData: {
    name: { en: "", ar: "" },
    description: { en: "", ar: "" },
    vendorId: "",
    categoryId: "",
    brandId: "",
    basePrice: 0,
    comparePrice: 0,
    costPrice: 0,
    images: [],
    tags: [],
    metaTitle: "",
    metaDescription: "",
    hasVariants: false,
    variantTypes: [],
    variants: [],
  },
  availableVariantTypes: [],
  variantAvailability: {},
  isSubmitting: false,
  validationErrors: {},
  isDirty: false,
  lastSaved: null,
}

// Reducer function
function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SET_STEP":
      return { ...state, currentStep: action.payload }

    case "UPDATE_BASE_PRODUCT_INFO":
      return {
        ...state,
        formData: { ...state.formData, ...action.payload },
        isDirty: true,
        validationErrors: {}, // Clear validation errors when data changes
      }

    case "UPDATE_VARIANT":
      return {
        ...state,
        formData: {
          ...state.formData,
          variants: state.formData.variants?.map((variant) =>
            variant.id === action.payload.variantId ? { ...variant, ...action.payload.data } : variant,
          ),
        },
        isDirty: true,
      }

    case "ADD_VARIANT":
      return {
        ...state,
        formData: {
          ...state.formData,
          variants: [...(state.formData.variants || []), action.payload],
        },
        isDirty: true,
      }

    case "REMOVE_VARIANT":
      return {
        ...state,
        formData: {
          ...state.formData,
          variants: state.formData.variants?.filter((variant) => variant.id !== action.payload),
        },
        isDirty: true,
      }

    case "SET_VARIANTS":
      return {
        ...state,
        formData: {
          ...state.formData,
          variants: action.payload,
        },
        isDirty: true,
      }

    case "SET_AVAILABLE_VARIANT_TYPES":
      return { ...state, availableVariantTypes: action.payload }

    case "SET_VARIANT_AVAILABILITY":
      return { ...state, variantAvailability: action.payload }

    case "SET_SUBMITTING":
      return { ...state, isSubmitting: action.payload }

    case "SET_VALIDATION_ERRORS":
      return { ...state, validationErrors: action.payload }

    case "RESET_FORM":
      return { ...initialState }

    case "MARK_SAVED":
      return { ...state, isDirty: false, lastSaved: new Date() }

    default:
      return state
  }
}

// Context interface
interface ProductFormContextType {
  // State
  currentStep: FormStep
  formData: ProductFormData
  availableVariantTypes: VariantType[]
  variantAvailability: VariantAvailability
  isSubmitting: boolean
  validationErrors: Record<string, string>
  isDirty: boolean
  lastSaved: Date | null

  // Navigation functions
  goToStep: (step: FormStep) => void
  nextStep: () => void
  previousStep: () => void
  canNavigateToStep: (step: FormStep) => boolean

  // Data update functions
  updateBaseProductInfo: (data: Partial<ProductFormData>) => void
  updateVariant: (variantId: string, data: Partial<ProductVariant>) => void
  addVariant: (variant: ProductVariant) => void
  removeVariant: (variantId: string) => void
  setVariants: (variants: ProductVariant[]) => void
  updateMultipleVariants: (variantIds: string[], updates: Partial<ProductVariant>) => void

  // Variant type management
  setAvailableVariantTypes: (types: VariantType[]) => void
  setVariantAvailability: (availability: VariantAvailability) => void

  // Validation functions
  validateCurrentStep: () => boolean
  validateForm: () => boolean
  getStepValidationErrors: (step: FormStep) => Record<string, string>

  // Form management
  resetForm: () => void
  submitForm: () => Promise<void>
  saveDraft: () => Promise<void>

  // Utility functions
  getFormProgress: () => number
  isStepComplete: (step: FormStep) => boolean
}

// Create context
const ProductFormContext = createContext<ProductFormContextType | undefined>(undefined)

// Custom hook to use the context
export function useProductForm(): ProductFormContextType {
  const context = useContext(ProductFormContext)
  if (context === undefined) {
    throw new Error("useProductForm must be used within a ProductFormProvider")
  }
  return context
}

// Provider component props
interface ProductFormProviderProps {
  children: React.ReactNode
  onSubmit?: (data: ProductFormData) => Promise<void>
  onError?: (error: Error) => void
  onSuccess?: () => void
}

/**
 * Converts ProductFormData to the format expected by the server
 * Extracts File objects from ProductImage objects and handles variant images
 */
function convertFormDataForSubmission(formData: ProductFormData): CreateProductWithVariantsDto {
  // Extract File objects from ProductImage objects
  const imageFiles =
    formData.images?.map((img) => {
      if (!(img.file instanceof File)) {
        throw new Error(`Invalid image file: ${img.name}. Expected File object but got ${typeof img.file}`)
      }
      return img.file
    }) || []

  // Convert variants and extract variant image files
  const variants =
    formData.variants?.map((variant) => ({
      barcode: variant.barcode,
      price: variant.price,
      comparePrice: variant.comparePrice,
      costPrice: variant.costPrice,
      inventory: variant.inventory,
      variantCombination: variant.variantCombination,
    })) || []

  return {
    name: formData.name,
    description: formData.description,
    vendorId: formData.vendorId,
    categoryId: formData.categoryId,
    brandId: formData.brandId,
    basePrice: formData.basePrice,
    comparePrice: formData.comparePrice,
    costPrice: formData.costPrice,
    images: imageFiles,
    tags: formData.tags,
    metaTitle: formData.metaTitle,
    metaDescription: formData.metaDescription,
    hasVariants: formData.hasVariants,
    variantTypes: formData.variantTypes,
    variants: variants,
  }
}

/**
 * Creates a FormData object for multipart/form-data submission
 */
function createFormDataForSubmission(data: CreateProductWithVariantsDto): FormData {
  const formData = new FormData()

  // Add basic fields
  formData.append("name[en]", data.name.en)
  formData.append("name[ar]", data.name.ar)

  if (data.description) {
    formData.append("description[en]", data.description.en || "")
    formData.append("description[ar]", data.description.ar || "")
  }

  formData.append("vendorId", data.vendorId)
  formData.append("categoryId", data.categoryId)

  if (data.brandId) {
    formData.append("brandId", data.brandId)
  }

  formData.append("basePrice", data.basePrice.toString())

  if (data.comparePrice) {
    formData.append("comparePrice", data.comparePrice.toString())
  }

  if (data.costPrice) {
    formData.append("costPrice", data.costPrice.toString())
  }

  // Add images
  data.images.forEach((file, index) => {
    if (!(file instanceof File)) {
      throw new Error(`Image at index ${index} is not a valid File object`)
    }
    formData.append("images", file, file.name)
  })

  // Add tags
  if (data.tags && data.tags.length > 0) {
    data.tags.forEach((tag) => {
      formData.append("tags[]", tag)
    })
  }

  // Add SEO fields
  if (data.metaTitle) {
    formData.append("metaTitle", data.metaTitle)
  }

  if (data.metaDescription) {
    formData.append("metaDescription", data.metaDescription)
  }

  formData.append("hasVariants", data.hasVariants.toString())

  // Add variant types
  if (data.variantTypes && data.variantTypes.length > 0) {
    data.variantTypes.forEach((typeId) => {
      formData.append("variantTypes[]", typeId)
    })
  }

  // Add variants
  if (data.variants && data.variants.length > 0) {
    data.variants.forEach((variant, index) => {
      const prefix = `variants[${index}]`

      if (variant.barcode) {
        formData.append(`${prefix}[barcode]`, variant.barcode)
      }

      formData.append(`${prefix}[price]`, variant.price.toString())

      if (variant.comparePrice) {
        formData.append(`${prefix}[comparePrice]`, variant.comparePrice.toString())
      }

      if (variant.costPrice) {
        formData.append(`${prefix}[costPrice]`, variant.costPrice.toString())
      }

      if (variant.inventory) {
        formData.append(`${prefix}[inventory]`, variant.inventory.toString())
      }

      // Add variant combinations
      variant.variantCombination.forEach((combo, comboIndex) => {
        formData.append(`${prefix}[variantCombination][${comboIndex}][variantTypeId]`, combo.variantTypeId)
        formData.append(`${prefix}[variantCombination][${comboIndex}][variantValueId]`, combo.variantValueId)
      })

      // Add variant image
      if (variant.image && variant.image instanceof File) {
        formData.append(`${prefix}[image]`, variant.image, variant.image.name)
      }
    })
  }

  return formData
}

/**
 * ProductFormProvider - Manages the state of the multi-step product form
 *
 * This provider encapsulates all form data, validation, and navigation logic
 * for the product creation form. It provides optimized state management
 * to handle large numbers of variants efficiently.
 *
 * Features:
 * - Multi-step navigation with validation
 * - Optimized variant management
 * - Real-time validation using Zod schema
 * - Draft saving and form reset capabilities
 * - Error handling and success notifications
 * - Proper image file handling and FormData creation
 *
 * @param children - React components that need access to form state
 * @param onSubmit - Callback function for form submission
 * @param onError - Callback function for error handling
 * @param onSuccess - Callback function for successful submission
 */
export function ProductFormProvider({ children, onSubmit, onError, onSuccess }: ProductFormProviderProps): JSX.Element {
  const [state, dispatch] = useReducer(formReducer, initialState)

  // Navigation functions
  const goToStep = useCallback((step: FormStep) => {
    dispatch({ type: "SET_STEP", payload: step })
  }, [])

  const nextStep = useCallback(() => {
    const steps = Object.values(FormStep)
    const currentIndex = steps.indexOf(state.currentStep)
    if (currentIndex < steps.length - 1) {
      dispatch({ type: "SET_STEP", payload: steps[currentIndex + 1] })
    }
  }, [state.currentStep])

  const previousStep = useCallback(() => {
    const steps = Object.values(FormStep)
    const currentIndex = steps.indexOf(state.currentStep)
    if (currentIndex > 0) {
      dispatch({ type: "SET_STEP", payload: steps[currentIndex - 1] })
    }
  }, [state.currentStep])

  const canNavigateToStep = useCallback(
    (step: FormStep): boolean => {
      const steps = Object.values(FormStep)
      const targetIndex = steps.indexOf(step)
      const currentIndex = steps.indexOf(state.currentStep)

      // Can always go back
      if (targetIndex <= currentIndex) return true

      // Can go to variant management if product info is complete and has variants
      if (step === FormStep.VARIANT_MANAGEMENT) {
        return state.formData.hasVariants && isStepComplete(FormStep.PRODUCT_INFO)
      }

      // Can go to review if previous steps are complete
      if (step === FormStep.REVIEW) {
        const productInfoComplete = isStepComplete(FormStep.PRODUCT_INFO)
        const variantManagementComplete = state.formData.hasVariants
          ? isStepComplete(FormStep.VARIANT_MANAGEMENT)
          : true
        return productInfoComplete && variantManagementComplete
      }

      return false
    },
    [state.currentStep, state.formData.hasVariants],
  )

  // Data update functions
  const updateBaseProductInfo = useCallback((data: Partial<ProductFormData>) => {
    dispatch({ type: "UPDATE_BASE_PRODUCT_INFO", payload: data })
  }, [])

  const updateVariant = useCallback((variantId: string, data: Partial<ProductVariant>) => {
    dispatch({ type: "UPDATE_VARIANT", payload: { variantId, data } })
  }, [])

  const addVariant = useCallback((variant: ProductVariant) => {
    dispatch({ type: "ADD_VARIANT", payload: variant })
  }, [])

  const removeVariant = useCallback((variantId: string) => {
    dispatch({ type: "REMOVE_VARIANT", payload: variantId })
  }, [])

  const setVariants = useCallback((variants: ProductVariant[]) => {
    dispatch({ type: "SET_VARIANTS", payload: variants })
  }, [])

  const updateMultipleVariants = useCallback((variantIds: string[], updates: Partial<ProductVariant>) => {
    variantIds.forEach((variantId) => {
      dispatch({ type: "UPDATE_VARIANT", payload: { variantId, data: updates } })
    })
  }, [])

  // Variant type management
  const setAvailableVariantTypes = useCallback((types: VariantType[]) => {
    dispatch({ type: "SET_AVAILABLE_VARIANT_TYPES", payload: types })
  }, [])

  const setVariantAvailability = useCallback((availability: VariantAvailability) => {
    dispatch({ type: "SET_VARIANT_AVAILABILITY", payload: availability })
  }, [])

  // Validation functions
  const validateCurrentStep = useCallback((): boolean => {
    const errors = getStepValidationErrors(state.currentStep)
    dispatch({ type: "SET_VALIDATION_ERRORS", payload: errors })
    return Object.keys(errors).length === 0
  }, [state.currentStep, state.formData])

  const validateForm = useCallback((): boolean => {
    try {
      // Convert form data to match schema expectations
      const dataToValidate = convertFormDataForSubmission(state.formData)

      // Debug: Log the data being validated
      console.log("Validating form data:", {
        hasImages: dataToValidate.images.length > 0,
        imageTypes: dataToValidate.images.map((img) => ({
          name: img.name,
          type: img.type,
          size: img.size,
          isFile: img instanceof File,
        })),
        hasVariants: dataToValidate.hasVariants,
        variantCount: dataToValidate.variants?.length || 0,
      })

      CreateProductFormSchema.parse(dataToValidate)
      dispatch({ type: "SET_VALIDATION_ERRORS", payload: {} })
      return true
    } catch (error) {
      console.error("Form validation error:", error)
      if (error instanceof z.ZodError) {
        const errors: Record<string, string> = {}
        error.errors.forEach((err) => {
          const path = err.path.join(".")
          errors[path] = err.message
        })
        dispatch({ type: "SET_VALIDATION_ERRORS", payload: errors })
      }
      return false
    }
  }, [state.formData])

  const getStepValidationErrors = useCallback(
    (step: FormStep): Record<string, string> => {
      const errors: Record<string, string> = {}

      switch (step) {
        case FormStep.PRODUCT_INFO:
          if (!state.formData.name?.en?.trim()) {
            errors.nameEn = "English product name is required"
          }
          if (!state.formData.name?.ar?.trim()) {
            errors.nameAr = "Arabic product name is required"
          }
          if (!state.formData.vendorId?.trim()) {
            errors.vendorId = "Vendor ID is required"
          }
          if (!state.formData.categoryId?.trim()) {
            errors.categoryId = "Category ID is required"
          }
          if (!state.formData.images || state.formData.images.length === 0) {
            errors.images = "At least one image is required"
          } else {
            // Validate that all images have valid File objects
            const invalidImages = state.formData.images.filter((img) => !(img.file instanceof File))
            if (invalidImages.length > 0) {
              errors.images = `${invalidImages.length} image(s) are invalid or corrupted`
            }
          }
          if (!state.formData.hasVariants && state.formData.basePrice <= 0) {
            errors.basePrice = "Base price must be greater than 0"
          }
          break

        case FormStep.VARIANT_MANAGEMENT:
          if (state.formData.hasVariants) {
            if (!state.formData.variants || state.formData.variants.length === 0) {
              errors.variants = "At least one variant is required"
            } else {
              state.formData.variants.forEach((variant, index) => {
                if (variant.price < 0) {
                  errors[`variant-${index}-price`] = "Price cannot be negative"
                }
                if (variant.inventory && variant.inventory < 0) {
                  errors[`variant-${index}-inventory`] = "Inventory cannot be negative"
                }
              })
            }
          }
          break

        case FormStep.REVIEW:
          // Final validation using the complete schema
          try {
            const dataToValidate = convertFormDataForSubmission(state.formData)
            CreateProductFormSchema.parse(dataToValidate)
          } catch (error) {
            if (error instanceof z.ZodError) {
              error.errors.forEach((err) => {
                const path = err.path.join(".")
                errors[path] = err.message
              })
            }
          }
          break
      }

      return errors
    },
    [state.formData],
  )

  // Form management
  const resetForm = useCallback(() => {
    dispatch({ type: "RESET_FORM" })
  }, [])

  const submitForm = useCallback(async (): Promise<void> => {
    if (!validateForm()) {
      throw new Error("Form validation failed")
    }

    dispatch({ type: "SET_SUBMITTING", payload: true })

    try {
      // Convert form data to submission format
      const submissionData = convertFormDataForSubmission(state.formData)

      // Debug: Log submission data
      console.log("Submitting form data:", {
        hasImages: submissionData.images.length > 0,
        imageDetails: submissionData.images.map((img) => ({
          name: img.name,
          type: img.type,
          size: img.size,
          isFile: img instanceof File,
        })),
        hasVariants: submissionData.hasVariants,
        variantCount: submissionData.variants?.length || 0,
      })

      if (onSubmit) {
        await onSubmit(submissionData as any) // Type assertion for compatibility
      }

      dispatch({ type: "MARK_SAVED" })
      onSuccess?.()
    } catch (error) {
      console.error("Form submission error:", error)
      onError?.(error as Error)
      throw error
    } finally {
      dispatch({ type: "SET_SUBMITTING", payload: false })
    }
  }, [state.formData, onSubmit, onError, onSuccess, validateForm])

  const saveDraft = useCallback(async (): Promise<void> => {
    try {
      // For draft saving, we can save the raw form data
      const draftData = {
        ...state.formData,
        // Convert images to a serializable format for localStorage
        images: state.formData.images.map((img) => ({
          id: img.id,
          name: img.name,
          size: img.size,
          type: img.type,
          // Note: File objects can't be serialized, so we lose the actual file data in drafts
          // In a real app, you'd upload to a temporary storage and save the URLs
        })),
      }

      localStorage.setItem("productFormDraft", JSON.stringify(draftData))
      dispatch({ type: "MARK_SAVED" })
    } catch (error) {
      console.error("Draft save error:", error)
      onError?.(error as Error)
    }
  }, [state.formData, onError])

  // Utility functions
  const getFormProgress = useCallback((): number => {
    const steps = Object.values(FormStep)
    const currentIndex = steps.indexOf(state.currentStep)
    return ((currentIndex + 1) / steps.length) * 100
  }, [state.currentStep])

  const isStepComplete = useCallback(
    (step: FormStep): boolean => {
      const errors = getStepValidationErrors(step)
      return Object.keys(errors).length === 0
    },
    [getStepValidationErrors],
  )

  // Memoized context value to prevent unnecessary re-renders
  const contextValue = useMemo(
    (): ProductFormContextType => ({
      // State
      currentStep: state.currentStep,
      formData: state.formData,
      availableVariantTypes: state.availableVariantTypes,
      variantAvailability: state.variantAvailability,
      isSubmitting: state.isSubmitting,
      validationErrors: state.validationErrors,
      isDirty: state.isDirty,
      lastSaved: state.lastSaved,

      // Navigation functions
      goToStep,
      nextStep,
      previousStep,
      canNavigateToStep,

      // Data update functions
      updateBaseProductInfo,
      updateVariant,
      addVariant,
      removeVariant,
      setVariants,
      updateMultipleVariants,

      // Variant type management
      setAvailableVariantTypes,
      setVariantAvailability,

      // Validation functions
      validateCurrentStep,
      validateForm,
      getStepValidationErrors,

      // Form management
      resetForm,
      submitForm,
      saveDraft,

      // Utility functions
      getFormProgress,
      isStepComplete,
    }),
    [
      state,
      goToStep,
      nextStep,
      previousStep,
      canNavigateToStep,
      updateBaseProductInfo,
      updateVariant,
      addVariant,
      removeVariant,
      setVariants,
      updateMultipleVariants,
      setAvailableVariantTypes,
      setVariantAvailability,
      validateCurrentStep,
      validateForm,
      getStepValidationErrors,
      resetForm,
      submitForm,
      saveDraft,
      getFormProgress,
      isStepComplete,
    ],
  )

  return <ProductFormContext.Provider value={contextValue}>{children}</ProductFormContext.Provider>
}

// Export types for external use
export type { ProductFormContextType, FormState }

export interface ProductFormData {
  name: MultiLanguageFieldType
  description?: MultiLanguageFieldType
  vendorId: string
  categoryId: string
  brandId?: string
  basePrice: number
  comparePrice?: number
  costPrice?: number
  images: ProductImage[]
  tags?: string[]
  metaTitle?: string
  metaDescription?: string
  hasVariants: boolean
  variantTypes?: string[]
  variants?: ProductVariant[]
}

export interface ProductImage {
  id: string
  file: File
  url: string
  name: string
  size?: number
  type?: string
}

// Export the DTO types for server-side use
export interface CreateProductWithVariantsDto {
  name: MultiLanguageFieldType
  description?: MultiLanguageFieldType
  vendorId: string
  categoryId: string
  brandId?: string
  basePrice: number
  comparePrice?: number
  costPrice?: number
  images: File[]
  tags?: string[]
  metaTitle?: string
  metaDescription?: string
  hasVariants: boolean
  variantTypes?: string[]
  variants?: ProductVariantDto[]
}

export interface ProductVariantDto {
  barcode?: string
  price: number
  comparePrice?: number
  costPrice?: number
  inventory?: number
  variantCombination: VariantCombinationDto[]
  image?: File
}

export interface VariantCombinationDto {
  variantTypeId: string
  variantValueId: string
}

// Export utility functions for external use
export { convertFormDataForSubmission, createFormDataForSubmission }
