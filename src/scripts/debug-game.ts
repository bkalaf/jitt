// src/scripts/debug-game.ts
import { markdownTable } from 'markdown-table';

const rawData = [
    { name: 'Bobby', type: 'TOWNSFOLK', team: 'GOOD', alive: 'ALIVE', role: 'Mayor', status: 'Bounced', seat: 0, reminders: [] },
    { name: 'Alice', role: 'Imp', team: 'EVIL', alive: 'DEAD', type: 'DEMON', status: 'Active', seat: 1, reminders: [] },
    { name: 'Greg', role: 'DRUNK', thinks: 'UNDERTAKER', team: 'GOOD', alive: 'ALIVE', type: 'TOWNSFOLK', status: 'Active', seat: 2, reminders: ['POISONER_POISONED', 'DRUNK_IS_THE_DRUNK']}
];

// 1. Define the master order
const headers = ['seat', 'name', 'team', 'type', 'thinks', 'role', 'alive', 'status', 'reminders']

// 2. Map the data based on that order
const rows = rawData.map(obj => 
  headers.map(key => String(obj[key as keyof typeof obj] ?? ''))
)

// 3. Generate the table
const table = markdownTable([
  headers.map(h => h.toUpperCase()), // Header row
  ...rows                            // Data rows
], { align: ['l', 'l', 'c', 'c', 'l', 'c', 'c']})
// const table = markdownTable([Object.keys(gameLog[0]), ...gameLog.map((obj) => Object.values(obj))]);

console.log(table);
