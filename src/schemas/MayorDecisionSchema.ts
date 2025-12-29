// src/schemas/MayorDecisionSchema.ts
import { z } from 'zod';

const MayorDecisionSchema = z.object({
    shouldBounce: z.boolean().default(false),
    targetID: z
        .int()
        .min(0, 'Must be greater than or equal to 0.')
        .max(20, 'Must be less than or equal to 20.')
        .describe("The ID of the seat around the grimoire to redirect the kill to, or the mayor if it's decided to not bounce"),
    reasoning: z.string().describe('Explanation for why this bounce helps game balance'),
});

export default MayorDecisionSchema;
