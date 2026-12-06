import '@testing-library/jest-dom'

/** jsdom has no layout APIs; ProseMirror and Radix call them, so give them inert stand-ins. */
class InertResizeObserver {
  observe (): void {}
  unobserve (): void {}
  disconnect (): void {}
}

globalThis.ResizeObserver ??= InertResizeObserver
for (const name of ['scrollIntoView', 'hasPointerCapture', 'releasePointerCapture'] as const) {
  Object.defineProperty(Element.prototype, name, { value: () => false, configurable: true, writable: true })
}
const emptyRects = (): DOMRectList => Object.assign([], { item: () => null })
const emptyRect = (): DOMRect => new DOMRect(0, 0, 0, 0)
Object.defineProperties(Range.prototype, {
  getClientRects:        { value: emptyRects, configurable: true },
  getBoundingClientRect: { value: emptyRect, configurable: true },
})
Object.defineProperty(document, 'elementFromPoint', { value: () => null, configurable: true })
globalThis.matchMedia ??= (query: string) => ({
  matches:             false,
  media:               query,
  onchange:            null,
  addListener:         () => {},
  removeListener:      () => {},
  addEventListener:    () => {},
  removeEventListener: () => {},
  dispatchEvent:       () => false,
})
