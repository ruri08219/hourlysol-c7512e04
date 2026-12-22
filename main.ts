// Entrypoint: the grader runs `node /bot/main.ts`.
// All strategy logic lives in strategy.ts (Tidepool washout + breakout);
// this file only hands control to it so the replay sees a clean start.
import { main } from './strategy.ts';

await main();
