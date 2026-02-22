"use client"

import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Circle } from "lucide-react"
import ProductInfoStep from "./product-info-step"
import VariantManagementStep from "./variant-management-step"
import ReviewProductStep from "./review-product-step"
import { FormStep, useProductForm } from "@/context/product-form-context"
import { useGetVariantsWithValuesQuery } from "@/redux/features/variantsApi"

const steps = [
  { id: FormStep.PRODUCT_INFO, title: "Product Information", description: "Complete product details" },
  { id: FormStep.VARIANT_MANAGEMENT, title: "Variant Management", description: "Configure product variants" },
  { id: FormStep.REVIEW, title: "Review Product", description: "Review and submit" },
]

export default function ProductForm() {
  const {
    currentStep,
    goToStep,
    canNavigateToStep,
    getFormProgress,
    isStepComplete,
    setAvailableVariantTypes,
  } = useProductForm()
  const {data , isLoading} = useGetVariantsWithValuesQuery()
  // Mock data loading - replace with actual API calls
  useEffect(() => {
    const fetchVariantTypes = async () => {
      if (!data?.data?.variantTypesWithValues) return;
      const mapped = data.data.variantTypesWithValues.map((item: any) => ({
        _id: item.type._id,
        name: item.type.name,
        slug: item.type.slug,
        values: (item.values || []).map((value: any) => ({
          _id: value._id,
          name: value.value,
          slug: value.slug,
          value: value.value,
        })),
      }));
      setAvailableVariantTypes(mapped);
    }
    fetchVariantTypes()
  }, [data])

  const progress = getFormProgress()

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <CardTitle className="text-lg sm:text-xl">
              Step {steps.findIndex((s) => s.id === currentStep) + 1} of {steps.length}
            </CardTitle>
            <span className="text-sm text-gray-500">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="mb-4" />

          {/* Step Navigation */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 overflow-x-auto">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center min-w-0 flex-1">
                <button
                  onClick={() => goToStep(step.id)}
                  className={`flex items-center space-x-2 p-2 sm:p-3 rounded-lg transition-colors text-left min-w-0 flex-1 ${
                    currentStep === step.id
                      ? "bg-blue-100 text-blue-700"
                      : isStepComplete(step.id)
                        ? "text-green-600 hover:bg-green-50"
                        : canNavigateToStep(step.id)
                          ? "text-gray-600 hover:bg-gray-50"
                          : "text-gray-400 cursor-not-allowed"
                  }`}
                  disabled={!canNavigateToStep(step.id)}
                >
                  {isStepComplete(step.id) ? <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" /> : <Circle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />}
                  <div className="text-left min-w-0 flex-1">
                    <div className="font-medium text-sm sm:text-base truncate">{step.title}</div>
                    <div className="text-xs opacity-75 hidden sm:block">{step.description}</div>
                  </div>
                </button>
                {index < steps.length - 1 && <div className="w-4 h-px sm:w-8 sm:h-px bg-gray-300 mx-1 sm:mx-2 flex-shrink-0" />}
              </div>
            ))}
          </div>
        </CardHeader>
      </Card>

      {/* Step Content */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          {currentStep === FormStep.PRODUCT_INFO && <ProductInfoStep />}

          {currentStep === FormStep.VARIANT_MANAGEMENT && (
            <VariantManagementStep
            />
          )}

          {currentStep === FormStep.REVIEW && (
            <ReviewProductStep
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
