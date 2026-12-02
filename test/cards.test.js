// Every settings card an aggregator renders must actually render under the same
// `require` the aggregator passes. 0.3.1 shipped a card that used `React` without
// the factory ever asking for it, so rendering threw and the whole settings page
// (including the sidebar's own top row) came out blank.
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { test } from 'node:test'

const root = join(import.meta.dirname, '..')

/**
 * A document just real enough for a component that decorates the DOM on apply.
 * These cards all run in a browser; the test only has to survive the same calls.
 */
if (globalThis.document === undefined) {
  const styleTag = () => ({ dataset: {}, textContent: '', parentNode: null, remove() {}, setAttribute() {}, removeAttribute() {}, style: {} })
  globalThis.document = {
    head: { appendChild: (tag) => tag, removeChild: (tag) => tag },
    body: { appendChild: (tag) => tag },
    documentElement: { setAttribute() {}, removeAttribute() {}, getAttribute: () => null, style: { setProperty() {}, removeProperty() {} }, hasAttribute: () => false },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: styleTag,
    addEventListener() {},
    removeEventListener() {},
  }
  globalThis.window = {
    addEventListener() {},
    removeEventListener() {},
    setTimeout: () => 0,
    clearTimeout() {},
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
  }
  // Node 21+ ships a read-only `navigator`; only fill it in when it is missing.
  if (globalThis.navigator === undefined) globalThis.navigator = { language: 'zh-CN' }
}
const { INTEROP } = await import(pathToFileURL(join(root, 'src', 'components.js')).href)

/** Just enough React to build an element tree and mount a card once. */
const React = {
  createElement: (type, props, ...kids) => ({ type, props, kids }),
  useState: (init) => [typeof init === 'function' ? init() : init, () => {}],
  useEffect: () => {},
  useReducer: (reducer, init) => [typeof init === 'function' ? init() : init, () => {}],
  useCallback: (fn) => fn,
  useMemo: (fn) => fn(),
  useRef: (value) => ({ current: value === undefined ? null : value }),
  useSyncExternalStore: (subscribe, get) => get(),
  Fragment: 'Fragment',
}

/**
 * The require the aggregator gives a vendored factory.
 *
 * It is not React only: delete-session asks for the shipped primitives bundle,
 * and a card that needs it must be reachable here too, or this test would fail
 * for a reason that never happens in the browser.
 */
const primitives = new Proxy({}, { get: () => () => null })
const require_ = (id) => {
  if (id === 'react') return React
  if (id === 'react/jsx-runtime') return { jsx: React.createElement, jsxs: React.createElement, Fragment: 'Fragment' }
  if (id === '@deepseek-ai/dsh-client-ui-primitives') return primitives
  throw new Error('the aggregator cannot provide ' + id)
}

for (const card of INTEROP.settingsCards) {
  test('settings card ' + card.component + ': ' + card.exportPath + ' renders under the aggregator require', async () => {
    const vendored = join(root, 'src', 'vendor', card.component + '.js')
    assert.ok(existsSync(vendored), card.component + ' is not vendored')
    const module = await import(pathToFileURL(vendored).href)
    const plugin = module.default(require_)
    // Some components only build their card inside apply() (declutter does), and the
    // aggregator applies before reading, so this has to do the same.
    if (typeof plugin.apply === 'function') {
      const ctx = {
        effect: (factory) => { try { return factory() } catch { return () => {} } },
        slots: { inject: () => {}, register: () => () => {}, subscribe: () => () => {} },
        locale: { register: () => () => {}, bind: () => (key) => key, subscribe: () => () => {} },
        get: () => undefined,
      }
      assert.doesNotThrow(() => plugin.apply(ctx), card.component + ': apply must not throw')
    }
    // `__settings` may hold getters (declutter does), so read the last key through
    // its descriptor - that is also how the aggregator reads it.
    const keys = card.exportPath.split('.')
    let value = plugin
    for (let index = 0; index < keys.length; index += 1) {
      if (value === undefined || value === null) break
      if (index === keys.length - 1) {
        const descriptor = Object.getOwnPropertyDescriptor(value, keys[index])
        value = descriptor !== undefined && descriptor.get !== undefined ? descriptor.get.call(value) : value[keys[index]]
      } else {
        value = value[keys[index]]
      }
    }
    assert.equal(typeof value, 'function', card.exportPath + ' is not a function on ' + card.component)
    // Both shapes the host asks for: the one-liner and the full page.
    assert.doesNotThrow(() => value({ view: 'summary' }), 'the summary view must not throw')
    assert.doesNotThrow(() => value({ view: 'page' }), 'the page view must not throw')
  })
}