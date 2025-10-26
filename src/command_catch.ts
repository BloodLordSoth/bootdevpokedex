import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length !== 1) {
    throw new Error("You must specify which Pokémon to catch.");
  }

  const name = args[0];
  console.log(`Throwing a Pokeball at ${name}...`);

  const chance = Math.floor(Math.random() * 50); // 0–49
  setTimeout(() => {
    if (chance > 25) {
      console.log(`You have managed to capture ${name}!`);
    } else {
      console.log(`${name} has managed to escape.`);
    }
  }, 500); // add a small delay for realism
}
