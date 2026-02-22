import type { VariantCombination } from "@/types/product"

/**
 * Generates a unique, deterministic key for a variant combination
 * This ensures React can efficiently track and update variant components
 *
 * @param combination - Array of variant combinations
 * @param prefix - Optional prefix for the key (default: "variant")
 * @returns A unique string key
 */
export function generateVariantKey(combination: VariantCombination[], prefix = "variant"): string {
  if (!combination || combination.length === 0) {
    return `${prefix}_empty_${Date.now()}`
  }

  // Sort combinations to ensure consistent key generation regardless of order
  const sortedCombination = [...combination].sort((a, b) => {
    const typeComparison = a.variantTypeId.localeCompare(b.variantTypeId)
    if (typeComparison !== 0) return typeComparison
    return a.variantValueId.localeCompare(b.variantValueId)
  })

  // Create a deterministic key from the sorted combination
  const keyParts = sortedCombination.map((combo) => `${combo.variantTypeId}:${combo.variantValueId}`)

  return `${prefix}_${keyParts.join("_")}`
}

/**
 * Generates a unique key for variant table rows
 * Combines variant ID with row index for extra uniqueness
 *
 * @param variantId - The variant's unique ID
 * @param index - The row index
 * @returns A unique string key for the table row
 */
export function generateVariantRowKey(variantId: string, index: number): string {
  return `variant_row_${variantId}_${index}`
}

/**
 * Generates a unique key for form inputs within variant editing
 *
 * @param variantId - The variant's unique ID
 * @param fieldName - The field being edited
 * @returns A unique string key for the input
 */
export function generateVariantInputKey(variantId: string, fieldName: string): string {
  return `variant_input_${variantId}_${fieldName}_${Date.now()}`
}

/**
 * Validates that a key is unique within a given array of keys
 * Useful for debugging key conflicts
 *
 * @param key - The key to validate
 * @param existingKeys - Array of existing keys
 * @returns Boolean indicating if the key is unique
 */
export function validateKeyUniqueness(key: string, existingKeys: string[]): boolean {
  return !existingKeys.includes(key)
}

/**
 * Generates a batch of unique keys for multiple variants
 * Ensures no duplicates in the batch
 *
 * @param combinations - Array of variant combinations
 * @param prefix - Optional prefix for all keys
 * @returns Array of unique keys
 */
export function generateVariantKeyBatch(combinations: VariantCombination[][], prefix = "variant"): string[] {
  const keys: string[] = []
  const keySet = new Set<string>()

  combinations.forEach((combination, index) => {
    let key = generateVariantKey(combination, prefix)

    // If key already exists, append index to make it unique
    if (keySet.has(key)) {
      key = `${key}_${index}`
    }

    keys.push(key)
    keySet.add(key)
  })

  return keys
}
