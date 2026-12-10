import { FastestStrategy, NearestStrategy, SmallestVehicleStrategy } from "./AssignmentStrategy.ts";
import { BikeCourier, MotorbikeCourier, VanCourier } from "./Courier.ts";
import { Dispatcher } from "./Dispatcher.ts";
import { Package } from "./Package.ts";

const dispatcher = new Dispatcher(new NearestStrategy());

dispatcher.addCourier(new BikeCourier("C1", "Awa", 1));
dispatcher.addCourier(new MotorbikeCourier("C2", "Moussa", 2));
dispatcher.addCourier(new VanCourier("C3", "Fatou", 5));

dispatcher.addPackage(new Package("P1", "Plateau", 2));
dispatcher.addPackage(new Package("P2", "Almadies", 3));
dispatcher.addPackage(new Package("P3", "Yoff", 100));
dispatcher.addPackage(new Package("P4", "Medina", 1));

console.log("--- New packages ---");
console.log(dispatcher.report());

console.log("\n--- Assigning with different strategies ---");
console.log("Nearest picks:", dispatcher.assign("P1").name);

dispatcher.setStrategy(new FastestStrategy());
console.log("Fastest picks:", dispatcher.assign("P2").name);

dispatcher.setStrategy(new SmallestVehicleStrategy());
console.log("Smallest vehicle picks:", dispatcher.assign("P3").name);

console.log("\n--- Package life cycle ---");
dispatcher.pickUp("P1");
dispatcher.deliver("P1");
dispatcher.pickUp("P2");
dispatcher.cancel("P3");
console.log(dispatcher.report());

// Awa is free again after delivering P1.
console.log("\nP4 goes to:", dispatcher.assign("P4").name);

console.log("\n--- Rules are protected ---");

function attempt(action: () => void): void {
  try {
    action();
  } catch (error) {
    console.log("Refused:", (error as Error).message);
  }
}

attempt(() => dispatcher.deliver("P4")); // not picked up yet
attempt(() => dispatcher.cancel("P2")); // already in transit
attempt(() => dispatcher.addPackage(new Package("P5", "Ouakam", -1))); // bad weight
