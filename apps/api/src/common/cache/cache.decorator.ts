// TODO: Exercise task 4 — Implement the @Cacheable(ttl) decorator
//
// Requirements:
// - Create a method decorator that caches the return value of the decorated method
// - Use CacheService (injected via the class instance — access it as `this.cacheService`)
// - Generate a cache key from the class name, method name, and serialized arguments
// - If a cached value exists and hasn't expired, return it instead of calling the method
// - If no cached value exists, call the method, cache the result, and return it
// - The ttl parameter is in seconds
//
// Usage example:
//   @Cacheable(60)
//   findById(id: string): Client | null { ... }
//
// Before implementing: read apps/api/src/common/cache/cache.service.ts
// The service using this decorator must have `cacheService: CacheService` as a property

export function Cacheable(ttlSeconds: number): MethodDecorator {
  return function (
    _target: object,
    _propertyKey: string | symbol,
    descriptor: PropertyDescriptor,
  ) {
    // TODO: Exercise task 4 — Replace this with the actual implementation
    // The original method should be wrapped, not replaced
    return descriptor
  }
}
