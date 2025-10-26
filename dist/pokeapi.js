export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    constructor() { }
    async fetchLocations(pageURL) {
        const url = pageURL ?? `${PokeAPI.baseURL}/location-area/`;
        const res = await fetch(url);
        if (!res.ok)
            throw new Error(`Failed to fetch locations: ${res.status}`);
        const data = await res.json();
        return data;
    }
    async fetchLocation(locationName) {
        const res = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`);
        if (!res.ok)
            throw new Error(`Failed to fetch location: ${res.status}`);
        const data = await res.json();
        return data;
    }
}
// Map forward 20 locations
export const mapCommand = {
    name: "map",
    description: "Show next 20 locations",
    callback: async (state) => {
        try {
            const data = await state.pokeAPI.fetchLocations(state.nextLocationsURL ?? undefined);
            data.results.forEach(loc => console.log(loc.name));
            state.nextLocationsURL = data.next;
            state.prevLocationsURL = data.previous;
        }
        catch (err) {
            console.error("Error fetching locations:", err);
        }
    },
};
// Map backward 20 locations
export const mapBackCommand = {
    name: "mapb",
    description: "Show previous 20 locations",
    callback: async (state) => {
        if (!state.prevLocationsURL) {
            console.log("You're on the first page");
            return;
        }
        try {
            const data = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
            data.results.forEach(loc => console.log(loc.name));
            state.nextLocationsURL = data.next;
            state.prevLocationsURL = data.previous;
        }
        catch (err) {
            console.error("Error fetching locations:", err);
        }
    },
};
