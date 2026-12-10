# Project 9: Courier Dispatch

A small TypeScript program that manages packages and assigns them to couriers.

## Run it

Needs Node 24 or newer. Nothing to install.

```bash
npm start
```

## Files

| File | What it does |
|---|---|
| `src/Package.ts` | A package and its life cycle |
| `src/Courier.ts` | Abstract `Courier` with bike, motorbike and van |
| `src/AssignmentStrategy.ts` | Three ways of choosing a courier |
| `src/Repository.ts` | Generic storage by id |
| `src/Dispatcher.ts` | Connects everything |
| `src/main.ts` | Demo |

## Where each lecture appears

| Lecture | In this project |
|---|---|
| 1. Why OOP (shared state to objects) | Each object owns its data; there are no global lists |
| 2. Encapsulation, responsibilities | `status` and `busy` are private; only methods can change them |
| 3. TypeScript fundamentals | Types everywhere, union type `PackageStatus` |
| 4. Inheritance | `BikeCourier`, `MotorbikeCourier`, `VanCourier` extend `Courier` |
| 5. Polymorphism, abstract classes | `maxWeight()` and `speed()` are abstract; each strategy implements `choose()` differently |
| 6. Generics | `Repository<T>` stores both couriers and packages |
| 7. UML | Class diagram below |
| 8. Use-case diagrams | Use-case diagram below |

## Class diagram

```mermaid
classDiagram
    class Package {
        +id: string
        +destination: string
        +weight: number
        -status: PackageStatus
        -courier: Courier
        +getStatus() PackageStatus
        +assignTo(courier)
        +pickUp()
        +deliver()
        +cancel()
        +describe() string
    }
    class Courier {
        <<abstract>>
        +id: string
        +name: string
        +distanceKm: number
        -busy: boolean
        +maxWeight()* number
        +speed()* number
        +canCarry(weight) boolean
        +minutesToDepot() number
        +take(weight)
        +release()
    }
    class AssignmentStrategy {
        <<interface>>
        +choose(couriers) Courier
    }
    class Dispatcher {
        -strategy: AssignmentStrategy
        +setStrategy(strategy)
        +addCourier(courier)
        +addPackage(pkg)
        +assign(packageId) Courier
        +pickUp(packageId)
        +deliver(packageId)
        +cancel(packageId)
        +report() string
    }
    class Repository~T~ {
        -items: Map
        +add(item)
        +get(id) T
        +all() T[]
    }

    Courier <|-- BikeCourier
    Courier <|-- MotorbikeCourier
    Courier <|-- VanCourier
    AssignmentStrategy <|.. NearestStrategy
    AssignmentStrategy <|.. FastestStrategy
    AssignmentStrategy <|.. SmallestVehicleStrategy
    Dispatcher --> AssignmentStrategy
    Dispatcher *-- Repository
    Repository o-- Package
    Repository o-- Courier
    Package --> "0..1" Courier
```

## Use-case diagram

```mermaid
flowchart LR
    D([Dispatcher])
    C([Courier])

    subgraph System[Courier Dispatch]
        U1((Register package))
        U2((Register courier))
        U3((Choose strategy))
        U4((Assign package))
        U5((Cancel package))
        U6((Pick up package))
        U7((Deliver package))
        U8((View report))
    end

    D --- U1
    D --- U2
    D --- U3
    D --- U4
    D --- U5
    D --- U8
    C --- U6
    C --- U7
```

## Package life cycle

```mermaid
stateDiagram-v2
    [*] --> created
    created --> assigned: assignTo
    assigned --> in_transit: pickUp
    in_transit --> delivered: deliver
    created --> cancelled: cancel
    assigned --> cancelled: cancel
    delivered --> [*]
    cancelled --> [*]
```
