import type { AssignmentStrategy } from "./AssignmentStrategy.ts";
import type { Courier } from "./Courier.ts";
import { Package } from "./Package.ts";
import { Repository } from "./Repository.ts";

export class Dispatcher {
  private couriers = new Repository<Courier>();
  private packages = new Repository<Package>();
  private strategy: AssignmentStrategy;

  constructor(strategy: AssignmentStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: AssignmentStrategy): void {
    this.strategy = strategy;
  }

  addCourier(courier: Courier): void {
    this.couriers.add(courier);
  }

  addPackage(pkg: Package): void {
    this.packages.add(pkg);
  }

  assign(packageId: string): Courier {
    const pkg = this.packages.get(packageId);
    const available = this.couriers.all().filter((c) => c.canCarry(pkg.weight));
    const courier = this.strategy.choose(available);
    if (!courier) {
      throw new Error(`No courier available for ${packageId}`);
    }
    pkg.assignTo(courier);
    return courier;
  }

  pickUp(packageId: string): void {
    this.packages.get(packageId).pickUp();
  }

  deliver(packageId: string): void {
    this.packages.get(packageId).deliver();
  }

  cancel(packageId: string): void {
    this.packages.get(packageId).cancel();
  }

  report(): string {
    return this.packages.all().map((p) => p.describe()).join("\n");
  }
}
