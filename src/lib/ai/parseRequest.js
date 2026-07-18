// AI assistant: stub for parsing the natural language procurement request to strict schema

/**
 * Parses a natural language procurement request into a structured ProcurementRequest.
 * @param {string} userInput
 * @returns {Promise<ProcurementRequest>}
 */
export async function parseRequest(userInput) {
  // TODO: replace this mock with OpenAI/LLM call
  return {
    product: '',
    quantity: null,
    currency: '',
    maximumUnitPrice: null,
    maximumTotalBudget: null,
    deliveryLocation: '',
    deliveryDeadline: null,
    requiredCriteria: [],
    preferredCriteria: [],
    excludedCriteria: []
  }
}
