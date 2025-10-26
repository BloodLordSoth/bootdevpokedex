import { CLICommand } from './state.js'

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string | null | undefined): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area/`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch locations: ${res.status}`);
    const data: ShallowLocations = await res.json();
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const res = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`);
    if (!res.ok) throw new Error(`Failed to fetch location: ${res.status}`);
    const data: Location = await res.json();
    return data;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
};

export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: any[];
  pokemon_encounters: any[];
};

export type State = {
  pokeAPI: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
};

// Map forward 20 locations
export const mapCommand: CLICommand = {
  name: "map",
  description: "Show next 20 locations",
  callback: async (state: State) => {
    try {
      const data = await state.pokeAPI.fetchLocations(state.nextLocationsURL ?? undefined);
      data.results.forEach(loc => console.log(loc.name));
      state.nextLocationsURL = data.next;
      state.prevLocationsURL = data.previous;
    } catch (err) {
      console.error("Error fetching locations:", err);
    }
  },
};

// Map backward 20 locations
export const mapBackCommand: CLICommand = {
  name: "mapb",
  description: "Show previous 20 locations",
  callback: async (state: State) => {
    if (!state.prevLocationsURL) {
      console.log("You're on the first page");
      return;
    }

    try {
      const data = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
      data.results.forEach(loc => console.log(loc.name));
      state.nextLocationsURL = data.next;
      state.prevLocationsURL = data.previous;
    } catch (err) {
      console.error("Error fetching locations:", err);
    }
  },
};
