// dsh-session-click-delay browser half, VENDORED by tools/vendor.mjs - DO NOT EDIT.
//
// Source: ../dsh-better-sidebar-left-src/components/dsh-session-click-delay/client.js  (v0.0.1, sha256 24bd48cbc85c77b2)
// Regenerate with npm run vendor; test/sync.test.js fails when this is stale.
//
// The component registers its factory with the host module loader; inside this
// package the factory is called directly, so only the outer wrapper is replaced.
// The factory body is the component own code, unchanged.
export default (require) => {
    const React = require('react')
    const h = React.createElement

    const NS = 'dsh-session-click-delay'
    /** Where the hold length lives. Shared with the settings card. */
    const HOLD_KEY = 'dsh-session-click-delay:hold-ms'
    /** Tuned default, and the fallback for an unreadable store. */
    const HOLD_DEFAULT = 120
    /** 0 turns the gate off; 600 is the top of the useful range. */
    const HOLD_MIN = 0
    const HOLD_MAX = 600
    /** A replay this recent still counts as the first half of a slow double click. */
    const SLOW_PAIR_MS = 900

    let heldClick = null
    let replaying = false
    let lastReplay = null

    // --- elements --------------------------------------------------------------

    function elementOf(node) {
      if (node === null || node === undefined) return null
      if (node.nodeType === 1) return node
      return node.parentElement === undefined ? null : node.parentElement
    }

    function rowOfNode(node) {
      const el = elementOf(node)
      if (!el || typeof el.closest !== 'function') return null
      return el.closest('[class*="_sessionRow"], [data-row-key^="session:"]')
    }

    /** The click has to land on the row's title, not on its buttons. */
    function titleOfRow(node, row) {
      const el = elementOf(node)
      if (!el || typeof el.closest !== 'function') return null
      const titleEl = el.closest('[class*="_title"]')
      if (titleEl === null || titleEl === undefined) return null
      if (typeof row.contains !== 'function' || !row.contains(titleEl)) return null
      return titleEl
    }

    function isRowSelected(row) {
      const name = row && typeof row.className === 'string' ? row.className : ''
      return /(^|\s)[A-Za-z0-9_-]*_selected(\s|$)/.test(name)
    }

    // --- the hold --------------------------------------------------------------

    /**
     * How long the first click is held, in milliseconds.
     *
     * Clamped rather than trusted: a hand-edited store must not be able to freeze
     * every click. 0 is a legitimate OFF, and anything past the top of the useful
     * range would make a double click impossible to finish.
     */
    function readHoldMs() {
      try {
        if (typeof localStorage !== 'undefined' && localStorage !== null) {
          const raw = localStorage.getItem(HOLD_KEY)
          if (raw !== null) {
            const parsed = Number(raw)
            if (Number.isFinite(parsed)) {
              return Math.min(HOLD_MAX, Math.max(HOLD_MIN, Math.round(parsed)))
            }
          }
        }
      } catch (error) {
        // A locked-down store must not stop the gate from working.
      }
      return HOLD_DEFAULT
    }

    /** Store a new hold. The next click reads it, so no reload is needed. */
    function writeHoldMs(value) {
      const parsed = Number(value)
      const clamped = Number.isFinite(parsed)
        ? Math.min(HOLD_MAX, Math.max(HOLD_MIN, Math.round(parsed)))
        : HOLD_DEFAULT
      try {
        if (typeof localStorage !== 'undefined' && localStorage !== null) {
          localStorage.setItem(HOLD_KEY, String(clamped))
        }
      } catch (error) {
        // Same as above: the in-memory path still applies on the next read.
      }
      return clamped
    }

    function releaseHeldClick() {
      if (heldClick === null) return null
      const held = heldClick
      heldClick = null
      if (held.timer !== null && typeof clearTimeout === 'function') clearTimeout(held.timer)
      return held
    }

    function replayClick(held) {
      const row = held.row
      if (!row || row.isConnected === false) return
      let event = null
      try {
        const view = typeof window === 'undefined' ? null : window
        event = new MouseEvent('click', { bubbles: true, cancelable: true, view, detail: 1, clientX: held.x, clientY: held.y })
      } catch (error) {
        event = null
      }
      if (event === null || typeof row.dispatchEvent !== 'function') return
      // Remember what this replay is about to replace: if the user turns out to be
      // double clicking (slowly), the dblclick handler puts the previous session back
      // so the rename never leaves them somewhere else.
      let previousRow = null
      try {
        previousRow = document.querySelector('[class*="_selected"][data-row-key^="session:"]')
      } catch (error) {
        previousRow = null
      }
      lastReplay = {
        row,
        previous: previousRow !== null && previousRow !== row ? previousRow : null,
        at: Date.now(),
      }
      replaying = true
      try {
        row.dispatchEvent(event)
      } finally {
        replaying = false
      }
    }

    // --- the gate --------------------------------------------------------------

    /**
     * Undo a replay that turned out to be the first half of a double click.
     *
     * Fast double clicks are handled by the hold. A slower one (say 350ms apart) lets
     * the replay navigate first and only then fires the product dblclick, so the
     * rename would leave the user on the wrong session. Here the previous session is
     * opened again and the product dialog keeps opening on the row that was double
     * clicked.
     */
    function onRowDoubleClick(event) {
      if (lastReplay === null) return
      if (event.button !== 0) return
      const row = rowOfNode(event.target)
      if (row === null || row !== lastReplay.row) return
      if (titleOfRow(event.target, row) === null) return
      const replay = lastReplay
      lastReplay = null
      if (Date.now() - replay.at > SLOW_PAIR_MS) return
      const previous = replay.previous
      if (previous === null || previous === undefined || previous.isConnected === false) return
      let event2 = null
      try {
        const view = typeof window === 'undefined' ? null : window
        event2 = new MouseEvent('click', { bubbles: true, cancelable: true, view, detail: 1 })
      } catch (error) {
        event2 = null
      }
      if (event2 === null || typeof previous.dispatchEvent !== 'function') return
      replaying = true
      try {
        previous.dispatchEvent(event2)
      } finally {
        replaying = false
      }
    }

    function onRowClick(event) {
      if (replaying) return
      if (event.button !== 0) return
      // Keyboard-activated clicks have no detail; leave them to the product.
      if (event.detail === 0) return
      const row = rowOfNode(event.target)
      if (row === null) return
      if (titleOfRow(event.target, row) === null) return
      // Only the row you are NOT on: the open session needs no navigation, and holding
      // its click would make the row feel dead.
      if (isRowSelected(row)) return
      if (event.detail >= 2) {
        if (heldClick !== null && heldClick.row === row) {
          releaseHeldClick()
          event.preventDefault()
          event.stopPropagation()
          return
        }
        // The first half of this pair was already replayed (the hold ran out); swallow
        // the second click as well and let the dblclick handler roll the navigation back.
        if (lastReplay !== null && lastReplay.row === row && Date.now() - lastReplay.at < SLOW_PAIR_MS) {
          event.preventDefault()
          event.stopPropagation()
        }
        return
      }
      const previous = releaseHeldClick()
      if (previous !== null) replayClick(previous)
      event.preventDefault()
      event.stopPropagation()
      heldClick = {
        row,
        x: event.clientX,
        y: event.clientY,
        at: Date.now(),
        timer: typeof setTimeout === 'function' ? setTimeout(() => {
          const held = releaseHeldClick()
          if (held !== null) replayClick(held)
        }, readHoldMs()) : null,
      }
    }

    // --- the settings card -----------------------------------------------------

    const CARD_CSS = [
      '.dscd-form{display:flex;flex-direction:column;gap:8px}',
      '.dscd-setting{position:relative;display:flex;align-items:center;gap:16px;padding:12px 0;width:100%}',
      '.dscd-setting-text{flex:1;min-width:0}',
      '.dscd-setting-title{font-size:13px;font-weight:600;line-height:20px}',
      '.dscd-setting-desc{font-size:12px;line-height:18px;color:var(--dsw-alias-label-primary,#111);opacity:0;margin-top:2px}',
      '.dscd-setting:hover .dscd-setting-desc{opacity:1}',
      '.dscd-input{flex:none;width:72px;height:28px;box-sizing:border-box;padding:0 8px;border-radius:6px;',
      'border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));background:transparent;',
      'color:var(--dsw-alias-label-primary,#111);font:inherit;font-size:13px;text-align:right;',
      'font-variant-numeric:tabular-nums}',
      '.dscd-input:focus-visible{outline:2px solid var(--dsw-focus-ring-color,rgba(76,141,255,.45));outline-offset:1px}',
      '.dscd-unit{flex:none;font-size:12px;color:var(--dsw-alias-label-secondary,#61666d)}',
    ].join('\n')

    function ensureCardStyle() {
      if (typeof document === 'undefined') return null
      const id = 'dsh-session-click-delay/card.css'
      const existing = document.querySelector('style[data-plugin-css="' + id + '"]')
      if (existing !== null) return existing
      const tag = document.createElement('style')
      tag.dataset.plugin = NS
      tag.dataset.pluginCss = id
      tag.textContent = CARD_CSS
      document.head.appendChild(tag)
      return tag
    }

    /** One numeric row: the copy on the left, the field on the right. */
    function DelayCard() {
      const [holdMs, setHoldMs] = React.useState(readHoldMs)
      return h('div', { className: 'dscd-form' },
        h('div', { className: 'dscd-setting' },
          h('div', { className: 'dscd-setting-text' },
            h('div', { className: 'dscd-setting-title' }, '单击延迟'),
            h('div', { className: 'dscd-setting-desc' }, '侧栏会话行的第一次点击先驻留这么久，让双击有机会触发 DSH 自己的改名；0 关闭。')),
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flex: 'none' } },
            h('input', {
              type: 'number',
              className: 'dscd-input',
              min: String(HOLD_MIN),
              max: String(HOLD_MAX),
              step: '10',
              value: String(holdMs),
              'aria-label': '单击延迟',
              onChange: (event) => {
                const next = writeHoldMs(event.target.value)
                setHoldMs(next)
              },
            }),
            h('span', { className: 'dscd-unit' }, 'ms'))))
    }

    // --- plugin ----------------------------------------------------------------

    function apply(ctx) {
      // The client graph can activate one bundle twice (boot row plus a reload);
      // a second listener pair would hold every click twice.
      if (typeof window !== 'undefined' && window.__DSH_SESSION_CLICK_DELAY__) return
      if (typeof window !== 'undefined') window.__DSH_SESSION_CLICK_DELAY__ = true
      console.info('[dsh-session-click-delay] ready — the first click on a session row is held')

      const install = () => {
        document.addEventListener('click', onRowClick, true)
        document.addEventListener('dblclick', onRowDoubleClick, true)
        return () => {
          document.removeEventListener('click', onRowClick, true)
          document.removeEventListener('dblclick', onRowDoubleClick, true)
          lastReplay = null
          releaseHeldClick()
          if (typeof window !== 'undefined') window.__DSH_SESSION_CLICK_DELAY__ = false
        }
      }
      if (ctx && typeof ctx.effect === 'function') ctx.effect(install)
      else install()

      if (ctx && typeof ctx.effect === 'function') {
        ctx.effect(() => {
          const tag = ensureCardStyle()
          return () => {
            if (tag !== null && tag.parentNode !== null) tag.parentNode.removeChild(tag)
          }
        }, NS + ': card stylesheet')

        // The switch on the plugin page. Inside the aggregator the row id is the
        // aggregator's, so that registration cannot match there - the aggregator
        // renders the exported card instead.
        ctx.effect(() => {
          try {
            return ctx.slots.inject('plugins.row.config', () =>
              ctx.slots.register(
                { name: 'plugins.row.config', key: 'dsh-session-click-delay#session-click-delay' },
                DelayCard,
              ))
          } catch (error) {
            console.warn('[' + NS + '] 无法挂载插件页设置：', error)
            return undefined
          }
        }, NS + ': row config')
      }
    }

    return {
      inject: ['slots'],
      // Exported so the aggregator renders this card rather than a copy; its own row
      // registration above only fires when the plugin is installed standalone.
      __settings: { DelayCard },
      __ui: { pluginId: NS, css: () => CARD_CSS },
      apply,
      __readHoldMs: readHoldMs,
      __writeHoldMs: writeHoldMs,
    }
  }
