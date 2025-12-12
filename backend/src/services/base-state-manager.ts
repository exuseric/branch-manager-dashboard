export class BaseStateManager<T extends object> {
  constructor(protected state: T) {}

  with(patch: Partial<T>) {
    return new (this.constructor as any)({
      ...this.state,
      ...patch,
    });
  }

  get value(): T {
    return this.state;
  }
}
