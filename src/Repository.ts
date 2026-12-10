// Generic storage: works for packages, couriers, or anything with an id.
export class Repository<T extends { id: string }> {
  private items = new Map<string, T>();

  add(item: T): void {
    if (this.items.has(item.id)) {
      throw new Error(`${item.id} already exists`);
    }
    this.items.set(item.id, item);
  }

  get(id: string): T {
    const item = this.items.get(id);
    if (!item) {
      throw new Error(`${id} not found`);
    }
    return item;
  }

  all(): T[] {
    return [...this.items.values()];
  }
}
