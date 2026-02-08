import type { State } from "./state.js";

export async function commandPokedex(
  state: State
): Promise<void> {
  console.log("Your Pokedex:");

  const names = Object.keys(state.pokedex);

  for (const name of names) {
    console.log(` - ${name}`);
  }
}

