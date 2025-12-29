//src/characters/fortuneteller.ts
import { Attributes, IGameState, IPlayer, ReminderToken } from '../types2';

export class FortuneTellerAttributes implements Partial<Attributes> {
    // Red Herring: One good player registers as the Demon to the Fortune Teller
    onWake(state: IGameState): IGameState {
        const target1 = state.players[0]; // Simplified selection
        const target2 = state.players[1];

        const isEvil =
            target1.alignment === 'EVIL' ||
            target2.alignment === 'EVIL' ||
            target1.attributes?.is({ team: 'TOWNSFOLK', role: 'FORTUNE_TELLER' }); // Red Herring check
        return state;
        // return self.attributes?.onAcceptInfo?.(state, isEvil ? 'YES' : 'NO') || state;
    }
}

// export class EmpathAttributes implements Partial<Attributes> {
//     onWake(state: GameState, self: Player): GameState {
//         const alive = state.players.filter((p) => p.status === 'ALIVE');
//         const idx = alive.findIndex((p) => p.id === self.id);

//         const left = alive[(idx - 1 + alive.length) % alive.length];
//         const right = alive[(idx + 1) % alive.length];

//         const count = [left, right].filter((p) => p.alignment === 'EVIL').length;
//         return self.attributes?.onAcceptInfo?.(state, count.toString()) || state;
//     }
// }
