// Deterministic validation of offers against requirements

/**
 * Validates a product offer against a procurement request.
 * @param {ProductOffer} offer
 * @param {ProcurementRequest} request
 * @returns {{eligible: boolean, failures: string[]}}
 */
export function validateOffer(offer, request) {
  const failures = [];
  if (
    request.maximumUnitPrice !== null &&
    offer.listedUnitPrice !== null &&
    offer.listedUnitPrice > request.maximumUnitPrice
  ) {
    failures.push('Unit price exceeds maximum');
  }
  if (
    request.quantity !== null &&
    offer.availableQuantity !== null &&
    offer.availableQuantity < request.quantity
  ) {
    failures.push('Insufficient available quantity');
  }
  // Add more checks as needed
  return {
    eligible: failures.length === 0,
    failures
  };
}
