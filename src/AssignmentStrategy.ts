import type { Courier } from "./Courier.ts";

// A strategy answers one question: which courier should take the package?
// It only receives couriers that are able to carry it.
export interface AssignmentStrategy {
  choose(couriers: Courier[]): Courier | undefined;
}

// The courier closest to the depot.
export class NearestStrategy implements AssignmentStrategy {
  choose(couriers: Courier[]): Courier | undefined {
    return [...couriers].sort((a, b) => a.distanceKm - b.distanceKm)[0];
  }
}

// The courier who can reach the depot soonest.
export class FastestStrategy implements AssignmentStrategy {
  choose(couriers: Courier[]): Courier | undefined {
    return [...couriers].sort((a, b) => a.minutesToDepot() - b.minutesToDepot())[0];
  }
}

// The smallest vehicle that can do the job, so big ones stay free.
export class SmallestVehicleStrategy implements AssignmentStrategy {
  choose(couriers: Courier[]): Courier | undefined {
    return [...couriers].sort((a, b) => a.maxWeight() - b.maxWeight())[0];
  }
}
