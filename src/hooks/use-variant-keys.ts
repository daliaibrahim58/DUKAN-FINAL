"use client"

import { useMemo } from "react"
import type { ProductVariant, VariantCombination } from "@/types/product"
import { generateVariantKey, generateVariantKeyBatch } from "@/utils/variant-key-generator"

/**
 * Custom hook for managing variant keys efficiently
 * Memoizes key generation to prevent unnecessary recalculations
 */
export function useVariantKeys(variants: ProductVariant[]) {
  // Generate memoized keys for all variants
  const variantKeys = useMemo(() => {
    return variants.map((variant, index) => ({
      id: variant.id,
      key: generateVariantKey(variant.variantCombination, "variant"),
      rowKey: `variant_row_${variant.id}_${index}`,
      index,
    }))
  }, [variants])

  // Generate a map for quick key lookups
  const keyMap = useMemo(() => {
    const map = new Map<string, string>()
    variantKeys.forEach(({ id, key }) => {
      map.set(id, key)
    })
    return map
  }, [variantKeys])

  // Validate key uniqueness
  const hasUniqueKeys = useMemo(() => {
    const keys = variantKeys.map((v) => v.key)
    const uniqueKeys = new Set(keys)
    return keys.length === uniqueKeys.size
  }, [variantKeys])

  return {
    variantKeys,
    keyMap,
    hasUniqueKeys,
    getKeyForVariant: (variantId: string) => keyMap.get(variantId),
    getRowKeyForIndex: (index: number) => variantKeys[index]?.rowKey,
  }
}

/**
 * Hook for managing keys during variant combination generation
 */
export function useVariantCombinationKeys(combinations: VariantCombination[][]) {
  const combinationKeys = useMemo(() => {
    return generateVariantKeyBatch(combinations, "combo")
  }, [combinations])

  const keyValidation = useMemo(() => {
    const uniqueKeys = new Set(combinationKeys)
    return {
      isValid: combinationKeys.length === uniqueKeys.size,
      duplicates: combinationKeys.filter((key, index) => combinationKeys.indexOf(key) !== index),
    }
  }, [combinationKeys])

  return {
    combinationKeys,
    keyValidation,
  }
}
