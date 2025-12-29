// src/routes/api/st/mayor-bounce.ts
import { createServerFn } from '@tanstack/react-start';
import client from '..';
import { zodResponseFormat } from 'openai/helpers/zod';
import MayorDecisionSchema from '../../../schemas/MayorDecisionSchema';
import z from 'zod';
import { estimateTokens } from '../../../utils/estimateTokens';

export const getMayorBounce = createServerFn({
    method: 'POST'
})
    .inputValidator(async (data: unknown) => {
        return z
            .object({
                gameCtxt: z.any(),
                targetId: z
                    .int()
                    .min(0, 'must be greater than or equal to 0')
                    .describe('The target ID (or the index) of the Mayor in the Grimoire.')
            })
            .parse(data);
    })
    .handler(async ({ data }: { data: { gameCtxt: any; targetId: number } }) => {
        // Use this inside your server function to log costs or truncate history
        const count = estimateTokens(JSON.stringify(data.gameCtxt));
        console.log(`Count: ${count}`);
        console.log(`Estimated cost for this bounce: $${(count / 1_000_000) * 0.15}`);

        const response = await client.chat.completions.parse({
            model: 'gpt4o-mini',
            messages: [
                { role: 'system', content: 'You are a Blood on the Clocktower Storyteller.' },
                { role: 'user', content: JSON.stringify(data.gameCtxt) }
            ],
            response_format: zodResponseFormat(MayorDecisionSchema, 'mayor_decision')
        });
        const decision = response.choices[0].message.parsed;
        if (decision == null) throw new Error('no decision');
        return decision;
    });
