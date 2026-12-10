// Abstract class: there is no "just a courier", only a specific kind.
export abstract class Courier {
  readonly id: string;
  readonly name: string;
  readonly distanceKm: number; // distance from the depot
  private busy = false;

  constructor(id: string, name: string, distanceKm: number) {
    this.id = id;
    this.name = name;
    this.distanceKm = distanceKm;
  }

  // Each subclass gives its own values.
  abstract maxWeight(): number;
  abstract speed(): number; // km per hour

  canCarry(weight: number): boolean {
    return !this.busy && weight <= this.maxWeight();
  }

  minutesToDepot(): number {
    return (this.distanceKm / this.speed()) * 60;
  }

  take(weight: number): void {
    if (!this.canCarry(weight)) {
      throw new Error(`${this.name} cannot take a ${weight} kg package right now`);
    }
    this.busy = true;
  }

  release(): void {
    this.busy = false;
  }
}

export class BikeCourier extends Courier {
  maxWeight(): number {
    return 5;
  }

  speed(): number {
    return 15;
  }
}

export class MotorbikeCourier extends Courier {
  maxWeight(): number {
    return 20;
  }

  speed(): number {
    return 40;
  }
}

export class VanCourier extends Courier {
  maxWeight(): number {
    return 500;
  }

  speed(): number {
    return 30;
  }
}
