// AI assistant: stub for parsing the natural language procurement request to strict schema

/**
 * Parses a natural language procurement request into a structured ProcurementRequest.
 * @param {string} userInput
 * @returns {Promise<ProcurementRequest>}
 */
// Simple rule-based parser for MVP
export async function parseRequest(userInput) {
  // Lowercase for easier matching
  const text = userInput.toLowerCase();
  let product = '';
  let quantity = null;
  let currency = '';
  let maximumUnitPrice = null;
  let maximumTotalBudget = null;
  let deliveryLocation = null;
  let deliveryDeadline = null;
  let requiredCriteria = [];
  let preferredCriteria = [];
  let excludedCriteria = [];

  // Product (look for 'chair', 'desk', etc.)
  const productMatch = text.match(/(\d+)?\s*(ergonomic )?(office )?(chair|desk|table|monitor|laptop|printer|keyboard|mouse)/);
  if (productMatch) {
    product = productMatch[0].replace(/\d+/g, '').trim();
  }

  // Quantity
  const quantityMatch = text.match(/(\d+)\s*(units|chairs|desks|tables|monitors|laptops|printers|keyboards|mice|pieces|pcs|items)?/);
  if (quantityMatch) {
    quantity = parseInt(quantityMatch[1], 10);
  }

  // Currency and price (improved and more robust)
  // Matches S$300, SGD 300, $300, 300 SGD, etc.
  const priceMatch = text.match(/(?:under|below|less than|maximum|up to)?\s*(s\$|\$)?\s*(\d{2,6})(?:\s*(sgd|usd|eur|gbp|aud|cad))?(?:\s*each|per unit|per chair)?/);
  if (priceMatch) {
    maximumUnitPrice = parseInt(priceMatch[2], 10);
    // Priority: explicit currency code > S$/$ prefix > fallback by location
    if (priceMatch[3]) {
      currency = priceMatch[3].toUpperCase();
    } else if (priceMatch[1]) {
      if (priceMatch[1].toUpperCase() === 'S$') currency = 'SGD';
      else if (priceMatch[1] === '$' && deliveryLocation === 'Singapore') currency = 'SGD';
      else if (priceMatch[1] === '$') currency = 'USD';
    }
    // If still no currency, but location is Singapore, default to SGD
    if (!currency && deliveryLocation === 'Singapore') {
      currency = 'SGD';
    }
  }

  // Delivery location
  const locationMatch = text.match(/to ([a-zA-Z ]+)( within| by| in|$)/);
  if (locationMatch) {
    deliveryLocation = locationMatch[1].trim();
  } else if (text.includes('singapore')) {
    deliveryLocation = 'Singapore';
  }

  // Delivery deadline
  const deadlineMatch = text.match(/within (\d+) (day|days|week|weeks|month|months)/);
  if (deadlineMatch) {
    const num = parseInt(deadlineMatch[1], 10);
    const unit = deadlineMatch[2];
    if (unit.startsWith('day')) deliveryDeadline = `${num} days`;
    else if (unit.startsWith('week')) deliveryDeadline = `${num * 7} days`;
    else if (unit.startsWith('month')) deliveryDeadline = `${num * 30} days`;
  }

  // Warranty
  const warrantyMatch = text.match(/(\d+)\s*(-|–|to|–)?\s*(year|years|month|months)\s*warranty/);
  if (warrantyMatch) {
    let months = parseInt(warrantyMatch[1], 10);
    if (warrantyMatch[3].startsWith('year')) months *= 12;
    requiredCriteria.push({ name: 'warranty months', value: months, importance: 'required' });
  }

  // Adjustable lumbar support
  if (text.includes('adjustable lumbar support')) {
    requiredCriteria.push({ name: 'adjustable lumbar support', importance: 'required' });
  }

  // Find missing fields
  const missingFields = [];
  if (!product) missingFields.push('product');
  if (!quantity) missingFields.push('quantity');
  if (!currency) missingFields.push('currency');
  if (!maximumUnitPrice) missingFields.push('maximumUnitPrice');
  if (!deliveryLocation) missingFields.push('deliveryLocation');

  const canProceed = missingFields.length === 0;

  return {
    product,
    quantity,
    currency,
    maximumUnitPrice,
    maximumTotalBudget,
    deliveryLocation,
    deliveryDeadline,
    requiredCriteria,
    preferredCriteria,
    excludedCriteria,
    canProceed,
    missingFields,
  };
}

