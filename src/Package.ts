import type { Courier } from "./Courier.ts";

export type PackageStatus = "created" | "assigned" | "in transit" | "delivered" | "cancelled";

// A package controls its own life cycle:
// created -> assigned -> in transit -> delivered
// It can be cancelled only before it is picked up.
export class Package {
  readonly id: string;
  readonly destination: string;
  readonly weight: number;
  private status: PackageStatus = "created";
  private courier: Courier | undefined;

  constructor(id: string, destination: string, weight: number) {
    if (weight <= 0) {
      throw new Error("Weight must be positive");
    }
    this.id = id;
    this.destination = destination;
    this.weight = weight;
  }

  getStatus(): PackageStatus {
    return this.status;
  }

  assignTo(courier: Courier): void {
    this.requireStatus("created");
    courier.take(this.weight);
    this.courier = courier;
    this.status = "assigned";
  }

  pickUp(): void {
    this.requireStatus("assigned");
    this.status = "in transit";
  }

  deliver(): void {
    this.requireStatus("in transit");
    this.courier?.release();
    this.status = "delivered";
  }

  cancel(): void {
    if (this.status !== "created" && this.status !== "assigned") {
      throw new Error(`Cannot cancel ${this.id}: it is already ${this.status}`);
    }
    this.courier?.release();
    this.status = "cancelled";
  }

  describe(): string {
    const who = this.courier ? ` (courier: ${this.courier.name})` : "";
    return `${this.id} to ${this.destination}, ${this.weight} kg: ${this.status}${who}`;
  }

  private requireStatus(expected: PackageStatus): void {
    if (this.status !== expected) {
      throw new Error(`${this.id} must be "${expected}" but is "${this.status}"`);
    }
  }
}
