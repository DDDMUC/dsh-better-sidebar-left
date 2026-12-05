import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { test } from 'node:test'

const root = join(import.meta.dirname, '..')
const module = await import(pathToFileURL(join(root, 'src', 'vendor', 'dsh-session-inline-rename.js')).href)
// The factory now asks for react, so this has to answer it like the aggregator does.
const plugin = module.default((id) => (id === 'react' ? { createElement: () => null, useState: (i) => [i, () => {}], useEffect: () => {} } : null))

test('this plugin renames the header title and nothing else', () => {
  // The sidebar row keeps its product behaviour: a click opens the session and the
  // product owns renaming there. The click gate that makes that double click land
  // lives in dsh-session-click-delay now, not here - so none of its machinery may
  // have been left behind, and none of the rename machinery may have gone with it.
  const source = readFileSync(join(root, 'src', 'vendor', 'dsh-session-inline-rename.js'), 'utf8')
  assert.ok(source.includes('[class*="_crumbCurrent"]'), 'the header title is still resolved')
  for (const gone of ['_sessionRow', '[data-row-key^="session:"]', 'HOLD_MS', 'readHoldMs', 'replayClick', 'onRowClick', 'onRowDoubleClick']) {
    assert.ok(!source.includes(gone), 'the click gate moved out; ' + gone + ' must be gone from this half')
  }
  assert.ok(!source.includes('onDoubleClick'), 'no double-click handler may remain')
  assert.ok(!source.includes('sessionIdOfRow'), 'the row id reader is gone too')
  assert.ok(source.includes('__settings') === false || source.includes('DelayCard') === false, 'the delay card moved with the gate')
})

/** A minimal element: real descendants, real closest(), fake attributes only. */
function nodeOf(attrs, children) {
  const node = {
    attributes: attrs,
    children: [],
    parentElement: null,
    getAttribute(name) { return name in attrs ? attrs[name] : null },
    querySelectorAll() {
      const found = []
      const walk = (current) => {
        for (const child of current.children) {
          if ('data-conversation-session' in child.attributes) found.push(child)
          walk(child)
        }
      }
      walk(node)
      return found
    },
    closest(selector) {
      let current = node
      while (current !== null && current !== undefined) {
        if (selector === '[data-conversation-session]' && 'data-conversation-session' in current.attributes) return current
        current = current.parentElement
      }
      return null
    },
  }
  for (const child of children ?? []) {
    child.parentElement = node
    node.children.push(child)
  }
  return node
}

test('the header title resolves its session from the DOM, not from the URL', () => {
  // The web front end has no router: location.href stays http://host:port/ no
  // matter which session is open, so the old location.hash/href lookup was dead.
  const crumb = nodeOf({ class: 'kiGsTW_crumb kiGsTW_crumbCurrent' }, [])
  const header = nodeOf({}, [crumb])
  const content = nodeOf({ 'data-conversation-session': 'abc' }, [])
  nodeOf({}, [header, content])
  assert.equal(plugin.__sessionIdForHeader(crumb), 'abc')
})

test('an embedded conversation panel does not pass for the outer one', () => {
  const crumb = nodeOf({ class: 'kiGsTW_crumbCurrent' }, [])
  const inner = nodeOf({ 'data-conversation-session': 'subagent-session' }, [])
  const outer = nodeOf({ 'data-conversation-session': 'outer-session' }, [inner])
  nodeOf({}, [nodeOf({}, [crumb]), outer])
  assert.equal(plugin.__sessionIdForHeader(crumb), 'outer-session')
})

test('two conversations on screen means no answer at all - never a guess', () => {
  const crumb = nodeOf({ class: 'kiGsTW_crumbCurrent' }, [])
  const left = nodeOf({ 'data-conversation-session': 'left' }, [])
  const right = nodeOf({ 'data-conversation-session': 'right' }, [])
  nodeOf({}, [nodeOf({}, [crumb]), left, right])
  assert.equal(plugin.__sessionIdForHeader(crumb), null)
})

/**
 * A DOM just big enough for openEditor: elements with inline styles, children,
 * a parent chain for closest(), and a computed style whose tokens resolve to nothing
 * (so the code has to fall back rather than crash).
 */
/** Just enough CSS matching for the selectors this plugin uses. */
function matches(element, selector) {
  if (element === null || element === undefined) return false
  const className = String(element.className || '')
  if (selector.startsWith('[class*="')) {
    const needle = selector.slice(selector.indexOf('"') + 1, selector.lastIndexOf('"'))
    return className.includes(needle)
  }
  if (selector.startsWith('[data-row-key^="')) {
    const prefix = selector.slice(selector.indexOf('"') + 1, selector.lastIndexOf('"'))
    return String(element.getAttribute('data-row-key') || '').startsWith(prefix)
  }
  if (selector === '[data-conversation-session]') return element.getAttribute('data-conversation-session') !== null
  if (selector === 'input, textarea, [contenteditable="true"]') {
    return element.tagName === 'INPUT' || element.tagName === 'TEXTAREA'
  }
  return false
}

function miniDom() {
  const make = (tag) => {
    const node = {
      tagName: String(tag).toUpperCase(),
      nodeType: 1,
      style: {},
      dataset: {},
      attributes: {},
      className: '',
      textContent: '',
      children: [],
      parentElement: null,
      isConnected: true,
      classList: { add() {}, remove() {}, contains() { return false }, toggle() {} },
      setAttribute(name, value) { this.attributes[name] = String(value) },
      getAttribute(name) { return this.attributes[name] ?? null },
      appendChild(child) { child.parentElement = this; this.children.push(child); return child },
      remove() { if (this.parentElement) this.parentElement.children = this.parentElement.children.filter((c) => c !== this) },
      querySelector(selector) {
        const found = []
        const walk = (current) => {
          for (const child of current.children) {
            if (matches(child, selector)) found.push(child)
            walk(child)
          }
        }
        walk(this)
        return found[0] ?? null
      },
      querySelectorAll() { return [] },
      closest(selector) {
        let current = this
        while (current !== null && current !== undefined) {
          for (const one of String(selector).split(',').map((part) => part.trim())) {
            if (matches(current, one)) return current
          }
          current = current.parentElement
        }
        return null
      },
      contains(other) {
        let node = other
        while (node !== null && node !== undefined) {
          if (node === this) return true
          node = node.parentElement
        }
        return false
      },
      getBoundingClientRect() { return { left: 100, top: 50, width: 180, height: 22, right: 280, bottom: 72 } },
      getContext() { return null },
      focus() {},
      select() { this.selectionStart = 0; this.selectionEnd = String(this.value).length },
      setSelectionRange(start, end) { this.selectionStart = start; this.selectionEnd = end },
      addEventListener() {},
      removeEventListener() {},
    }
    return node
  }
  const head = make('head')
  const body = make('body')
  const document = {
    head,
    body,
    createElement: make,
    querySelector() { return null },
    querySelectorAll() { return [] },
    addEventListener() {},
    removeEventListener() {},
  }
  const computed = {
    fontFamily: 'system-ui',
    fontSize: '14px',
    fontWeight: '500',
    fontStyle: 'normal',
    letterSpacing: 'normal',
    lineHeight: '22px',
    textAlign: 'start',
    color: 'rgb(31, 32, 35)',
    paddingLeft: '0px',
    paddingTop: '0px',
    getPropertyValue() { return '' },
  }
  const window = {
    innerWidth: 1280,
    getComputedStyle() { return computed },
    getSelection() { return { removeAllRanges() {} } },
    addEventListener() {},
    removeEventListener() {},
  }
  return { document, window }
}

test('opening the editor really builds the pill (the bug this guards)', async () => {
  // The previous revision logged `brand` before its const declared it: openEditor threw
  // a temporal-dead-zone error AFTER the click was already swallowed, so clicking the
  // header did nothing at all - and every other test stayed green because none of them
  // ever opened an editor.
  const saved = { document: globalThis.document, window: globalThis.window }
  const dom = miniDom()
  globalThis.document = dom.document
  globalThis.window = dom.window
  try {
    const factory = (await import(pathToFileURL(join(root, 'src', 'vendor', 'dsh-session-inline-rename.js')).href)).default
    const plugin = factory((id) => (id === 'react' ? { createElement: () => null, useState: (i) => [i, () => {}], useEffect: () => {} } : null))
    const titleEl = dom.document.createElement('span')
    titleEl.textContent = 'Review session studio brief file'
    plugin.__openEditor({ sessionId: 'abc', titleEl, surface: 'header' })

    const wrap = dom.document.body.children.filter((node) => node.className === 'dsr-wrap')[0]
    assert.ok(wrap !== undefined, 'the editor box must be appended to the body')
    assert.equal(wrap.children.length, 1, 'the box holds exactly one field')
    assert.equal(wrap.children[0].tagName, 'INPUT', 'the field is an input')
    assert.equal(wrap.style.height, '40px', 'the header pill is the product 40px field')
    assert.equal(wrap.style.borderRadius, '20px', 'a 40px box caps at half its height: a true 20px semicircle')
    assert.match(wrap.style.padding, /^[0-9]+px 14px$/, 'the field keeps the product horizontal padding: 0 14px')
    assert.equal(wrap.style.boxShadow, 'inset 0 0 0 1px #3964fe', 'the ring is the reference blue, inset')
    assert.equal(titleEl.style.visibility, 'hidden', 'the title underneath is hidden while editing')
    const field = wrap.children[0]
    assert.equal(field.selectionStart, 'Review session studio brief file'.length, 'the caret sits after the last character, nothing is selected')
    assert.equal(field.selectionEnd, 'Review session studio brief file'.length, 'no selection band on open')
  } finally {
    if (saved.document === undefined) delete globalThis.document
    else globalThis.document = saved.document
    if (saved.window === undefined) delete globalThis.window
    else globalThis.window = saved.window
  }
})
