//src/characters/reminderTokens/index.ts
import { BureaucratReminderTokenThreeVotes } from './BureaucratReminderTokenThreeVotes';
import { ButlerReminderMaster } from './ButlerReminderMaster';
import { DrunkReminderIsTheDrunk } from './DrunkReminderIsTheDrunk';
import { FibbinReminderTokenNoAbility } from './FibbinReminderTokenNoAbility';
import { FortuneTellerReminderRedHerring } from './FortuneTellerReminderRedHerring';
import { ImpReminderDead } from './ImpReminderDead';
import { InvestigatorReminderFalse } from './InvestigatorReminderFalse';
import { InvestigatorReminderTrue } from './InvestigatorReminderTrue';
import { LibrarianReminderFalse } from './LibrarianReminderFalse';
import { LibrarianReminderTrue } from './LibrarianReminderTrue';
import { MonkReminderSafe } from './MonkReminderSafe';
import { PoisonerReminderPoisoned } from './PoisonerReminderPoisoned';
import { RavenkeeperReminderDiedTonight } from './RavenkeeperReminderDiedTonight';
import { ScarletWomanReminderIsTheDemon } from './ScarletWomanReminderIsTheDemon';
import { SlayerReminderNoAbility } from './SlayerReminderNoAbility';
import { SpiritOfIvoryReminderTokenNoMoreEvil } from './SpiritOfIvoryReminderTokenNoMoreEvil';
import { ThiefReminderTokenNegativeVote } from './ThiefReminderTokenNegativeVote';
import { UndertakerReminderDead } from './UndertakerReminderDead';
import { VirginReminderNoAbility } from './VirginReminderNoAbility';

const reminderTokenLookup = {
    BUREAUCRAT_THREE_VOTES: BureaucratReminderTokenThreeVotes,
    BUTLER_MASTER: ButlerReminderMaster,
    DRUNK_IS_THE_DRUNK: DrunkReminderIsTheDrunk,
    FIBBIN_NO_ABILITY: FibbinReminderTokenNoAbility,
    FORTUNE_TELLER_RED_HERRING: FortuneTellerReminderRedHerring,
    IMP_DEAD: ImpReminderDead,
    INVESTIGATOR_MINION: InvestigatorReminderTrue,
    INVESTIGATOR_WRONG: InvestigatorReminderFalse,
    LIBRARIAN_OUTSIDER: LibrarianReminderTrue,
    LIBRARIAN_WRONG: LibrarianReminderFalse,
    MONK_SAFE: MonkReminderSafe,
    POISONER_POISONED: PoisonerReminderPoisoned,
    RAVENKEEPER_DIED_TONIGHT: RavenkeeperReminderDiedTonight,
    SCARLET_WOMAN_IS_THE_DEMON: ScarletWomanReminderIsTheDemon,
    SLAYER_NO_ABILITY: SlayerReminderNoAbility,
    SPIRIT_OF_IVORY_NO_MORE_EVIL: SpiritOfIvoryReminderTokenNoMoreEvil,
    THIEF_NEGATIVE_VOTE: ThiefReminderTokenNegativeVote,
    UNDERTAKER_DEAD: UndertakerReminderDead,
    VIRGIN_NO_ABILITY: VirginReminderNoAbility,
    WASHERWOMAN_TOWNSFOLK: InvestigatorReminderTrue,
    WASHERWOMAN_WRONG: InvestigatorReminderFalse,
};

export type ReminderTokenKeys = keyof typeof reminderTokenLookup;

export default reminderTokenLookup as Record<ReminderTokenKeys, ReminderToken>;
