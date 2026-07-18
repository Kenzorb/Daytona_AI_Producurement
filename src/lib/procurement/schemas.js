// Zod schemas for procurement types
import { z } from 'zod';

export const CriterionSchema = z.object({
  name: z.string(),
  value: z.union([z.string(), z.number(), z.boolean()]).optional(),
  importance: z.enum(['required', 'preferred'])
});

export const ProcurementRequestSchema = z.object({
  product: z.string(),
  quantity: z.number().nullable(),
  currency: z.string(),
  maximumUnitPrice: z.number().nullable(),
  maximumTotalBudget: z.number().nullable(),
  deliveryLocation: z.string().nullable(),
  deliveryDeadline: z.string().nullable(),
  requiredCriteria: z.array(CriterionSchema),
  preferredCriteria: z.array(CriterionSchema),
  excludedCriteria: z.array(CriterionSchema)
});

// Add more schemas as needed
