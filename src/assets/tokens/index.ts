//src/characters/index.ts
import { BaronCharacter } from './BaronCharacter';
import { BeggarCharacter } from './BeggarCharacter';
import { BootleggerCharacter } from './BootleggerCharacter';
import { BureaucratCharacter } from './BureaucratCharacter';
import { ButlerCharacter } from './ButlerCharacter';
import { ChefCharacter } from './ChefCharacter';
import { DrunkCharacter } from './DrunkCharacter';
import { EmpathCharacter } from './EmpathCharacter';
import { FibbinCharacter } from './FibbinCharacter';
import { FortuneTellerCharacter } from './FortuneTellerCharacter';
import { GardenerCharacter } from './GardenerCharacter';
import { GunslingerCharacter } from './GunslingerCharacter';
import { ImpCharacter } from './ImpCharacter';
import { InvestigatorCharacter } from './InvestigatorCharacter';
import { LibrarianCharacter } from './LibrarianCharacter';
import { MayorCharacter } from './MayorCharacter';
import { MonkCharacter } from './MonkCharacter';
import { PoisonerCharacter } from './PoisonerCharacter';
import { RavenkeeperCharacter } from './RavenkeeperCharacter';
import { RecluseCharacter } from './RecluseCharacter';
import { SaintCharacter } from './SaintCharacter';
import { ScapegoatCharacter } from './ScapegoatCharacter';
import { ScarletWomanCharacter } from './ScarletWomanCharacter';
import { SentinelCharacter } from './SentinelCharacter';
import { SlayerCharacter } from './SlayerCharacter';
import { SoldierCharacter } from './SoldierCharacter';
import { SpiritOfIvoryCharacter } from './SpiritOfIvoryCharacter';
import { SpyCharacter } from './SpyCharacter';
import { ThiefCharacter } from './ThiefCharacter';
import { UndertakerCharacter } from './UndertakerCharacter';
import { VirginCharacter } from './VirginCharacter';
import { WasherwomanCharacter } from './WasherwomanCharacter';

const characterLookup = {
    BARON: BaronCharacter,
    BEGGAR: BeggarCharacter,
    BOOTLEGGER: BootleggerCharacter,
    BUREAUCRAT: BureaucratCharacter,
    BUTLER: ButlerCharacter,
    CHEF: ChefCharacter,
    DRUNK: DrunkCharacter,
    EMPATH: EmpathCharacter,
    FIBBIN: FibbinCharacter,
    FORTUNE_TELLER: FortuneTellerCharacter,
    GARDENER: GardenerCharacter,
    GUNSLINGER: GunslingerCharacter,
    IMP: ImpCharacter,
    INVESTIGATOR: InvestigatorCharacter,
    LIBRARIAN: LibrarianCharacter,
    MAYOR: MayorCharacter,
    MONK: MonkCharacter,
    POISONER: PoisonerCharacter,
    RAVENKEEPER: RavenkeeperCharacter,
    RECLUSE: RecluseCharacter,
    SAINT: SaintCharacter,
    SCAPEGOAT: ScapegoatCharacter,
    SCARLET_WOMAN: ScarletWomanCharacter,
    SENTINEL: SentinelCharacter,
    SLAYER: SlayerCharacter,
    SOLDIER: SoldierCharacter,
    SPIRIT_OF_IVORY: SpiritOfIvoryCharacter,
    SPY: SpyCharacter,
    THIEF: ThiefCharacter,
    UNDERTAKER: UndertakerCharacter,
    VIRGIN: VirginCharacter,
    WASHERWOMAN: WasherwomanCharacter
};

export default characterLookup;
export type RoleKeys = keyof typeof characterLookup;