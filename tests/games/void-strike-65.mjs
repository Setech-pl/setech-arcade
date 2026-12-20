// Test knowledge for Void Strike 65 v0.7.0 - RAM addresses checked against
// the running game in the emulator spike (docs/spike-emulator.md §1, v0.2.2),
// re-checked for v0.2.3 (only the summary's display list moved, $0B72 ->
// $0B58), for v0.3.0, for v0.5.0, for v0.5.1, for v0.6.0 and for v0.7.0 (unchanged: the
// save test reaches the level-1 summary with them; v0.6.0's labels
// game_state $9A, BROAD_PLAYER_HEALTH $4E5D, PLAYER_LIVES $4EAB, boss_slot
// $6DE8, summary_display_list $0B58; the save record is still sector 599). They drive the tests only; the site
// needs none of them.
export const GAME_STATE = 0x9a; // 0 loader, 1 main menu, 6 gameplay
export const SAVE_SECTOR = 599; // the best-score record ("VR" ...)

export const inMenu = { addr: GAME_STATE, value: 1 };
export const inGameplay = { addr: GAME_STATE, value: 6 };

// From power-on to the level-end summary, by which time the record is on the
// disk: menu, START GAME, gameplay held invincible (hull $4E5D, lives $4EAB),
// a bot to the boss ($6DE8 becomes a JMP at the boss entry; $0C40 was the
// boss charset byte up to v0.3.0; v0.5.0-v0.5.1 waited for the region run's
// $55 at $0C40, ~250 frames after the entry; v0.6.0's per-level runs no longer
// put it there, so a plain 250-frame settle delay stands in) and through the
// fight, until ANTIC's
// display list is the summary's ($0B58). Since v0.5.0 the menu takes two
// presses and reads its code from the disk: a press before about frame 1,320
// is ignored, and START needs about 330 frames after the first press
// (measured in the page's emulator, 2026-12-02); the waits below keep a margin.
// The hunt bot no longer holds UP: pressed against the v0.5.0 level-1 boss it
// leaves the last module standing (hp 1); at its own height it finishes the
// fight and the summary comes at about frame 8,500.
export const toSummaryScript = `
until 0x9A 1 1500
frames 1000
fire 1
frames 4
fire 0
frames 600
fire 1
frames 4
fire 0
until 0x9A 6 600
hold 0x4E5D 10
hold 0x4EAB 3
sweep 40
until 0x6DE8 0x4C 8000
frames 250
sweep 0
hunt 0x80 0x30 0xC8 30
untildl 0x0B58 30000
hunt off
unhold 0x4E5D
unhold 0x4EAB
frames 200
`;
