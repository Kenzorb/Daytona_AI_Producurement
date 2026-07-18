// Deterministic ranking of offers

/**
 * Ranks offers based on scoring formula.
 * @param {ProductOffer[]} offers
 * @param {ProcurementRequest} request
 * @returns {Array<{offer: ProductOffer, score: number, breakdown: any}>}
 */
export function rankOffers(offers, request) {
  // TODO: implement real scoring logic
  return offers.map((offer) => ({
    offer,
    score: 0,
    breakdown: {}
  }));
}
