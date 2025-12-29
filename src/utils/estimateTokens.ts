// src/utils/estimateTokens.ts
import { encodingForModel } from 'js-tiktoken';

export function estimateTokens(text: string) {
    const enc = encodingForModel('gpt-4o-mini');
    const tokens = enc.encode(text);
    return tokens.length;
}

// // Use this inside your server function to log costs or truncate history
// const count = estimateTokens(JSON.stringify(gameContext));
// console.log(`Estimated cost for this bounce: $${(count / 1_000_000) * 0.15}`);
