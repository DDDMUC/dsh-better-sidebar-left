// dsh-sidebar-strip browser half, VENDORED by tools/vendor.mjs - DO NOT EDIT.
//
// Source: https://github.com/DDDMUC/dsh-sidebar-strip/src/client.js  (v0.0.1, sha256 aa5fe7bc1a553677)
// Regenerate with npm run vendor; test/sync.test.js fails when this is stale.
//
// The component registers its factory with the host module loader; inside this
// package the factory is called directly, so only the outer wrapper is replaced.
// The factory body is the component own code, unchanged.
export default function () {
    var STYLE_ID = 'dsh-sidebar-strip-styles'
    var WIDTH = 56
    // DSH's FishLogo: 23.16 x 17.04 user units, drawn at width 24 in the rail.
    var WHALE_WIDTH = 24
    var WHALE_HEIGHT = WHALE_WIDTH * 17.04 / 23.16
    var WHALE_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z'
    var WHALE_MASK = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 23.16 17.04"><path fill="black" d="' + WHALE_PATH + '"/></svg>'
    ) + '")'

    var DARWIN_RAIL = 'html[data-platform="darwin"] [data-sidebar-collapsed]:not([data-sidebar-drawer])'
    var WINDOWS_RAIL = 'html[data-windows-titlebar] [data-sidebar-collapsed]:not([data-sidebar-drawer])'
    // DSH writes the full grid template inline (centre + rightbar tracks). The
    // upstream rule hardcoded those trailing tracks to 0px, which drops an open
    // right panel. Keep the tracks DSH wrote in this custom property and only
    // replace the first one; fall back to the old value before JS has synced.
    var REST_PROP = '--dsh-strip-rest-columns'
    var REST_FALLBACK = 'minmax(0px, 1fr) minmax(0px, 0px)'
    var GRID_REST = 'var(' + REST_PROP + ', ' + REST_FALLBACK + ')'

    var CSS = [
      // ---------------------------------------------------------------------
      // macOS: original upstream rules.
      // ---------------------------------------------------------------------
      DARWIN_RAIL + ' {',
      '  grid-template-columns: ' + WIDTH + 'px minmax(0px, 1fr) minmax(0px, 0px) !important;',
      // 主内容标题行用这个变量留出 leading seat 的宽度；seat 已经被我们藏了（按钮重复），
      // 变量还留在 160px，标题就会空出 140px（160 - 20）。
      // 30px → 标题行 padding-inline-start = 30 - 20 = 10px。
      '  --dsh-frame-leading-clearance: 30px !important;',
      '}',
      // 首帧还没轮到 JS 量：先用 CSS 把最终位置占住，否则鲸鱼会先在自然位置(28)
      // 停一下，等 JS 量完再跳到 61 —— 「先在上面，再突然跳过来」。
      // 33 = target 61 - rail 自然位置 28；JS 量到的值会通过 inline style 覆盖它。
      DARWIN_RAIL + ' [data-sidebar-toggle] {',
      '  position: relative !important;',
      '  top: 33px !important;',
      '}',
      DARWIN_RAIL + ':has(> [data-sidebar-toggle]) {',
      '  justify-content: center !important;',
      '}',
      // 收起态下侧栏自己的 toggle 已经是「展开」、也自带新会话 ⊕。
      // 主内容左上角那个 leading seat 里是同一组按钮（展开侧栏 + 新建会话），
      // 留着就是每个都有两份 —— 整个 seat 在窄条生效时藏掉。
      DARWIN_RAIL + ' [data-shell-leading] {',
      '  display: none !important;',
      '}',
      '@media (prefers-reduced-motion: reduce) {',
      '  ' + DARWIN_RAIL + ' {',
      '    transition: none !important;',
      '  }',
      '}',

      // ---------------------------------------------------------------------
      // Windows desktop: local fork addition (DSH 0.3.0-rc.2).
      // Only the resting rail state matches; expanded/drawer are untouched.
      // ---------------------------------------------------------------------
      WINDOWS_RAIL + ' {',
      '  grid-template-columns: ' + WIDTH + 'px ' + GRID_REST + ' !important;',
      // Consumed by the fullscreen right-panel max-width rule.
      '  --dsh-windows-sidebar-width: ' + WIDTH + 'px !important;',
      '}',
      // Native Windows drops the sidebar/centre divider. With the rail visible
      // bring back a hairline so the strip is a deliberate surface, not icons
      // floating in the empty margin.
      WINDOWS_RAIL + ' [class*="sidebarCol"] {',
      '  border-right: 0.5px solid var(--dsw-alias-border-l3, rgba(127, 127, 127, 0.18)) !important;',
      '}',
      // dsh-sidebar-rail's hover float (html[data-dsh-rail-hovered="on"]) pins
      // the real expanded sidebar at fixed top:0. That is right on macOS, but
      // on Windows it paints the whale/wordmark over the 40px caption and its
      // 应用/编辑 menus. Keep the overlay below the caption: same x, width,
      // bottom and z-order as the rail plugin, only the top moves down.
      'html[data-windows-titlebar][data-dsh-rail-hovered="on"] [class*="sidebarCol"] {',
      '  top: var(--dsh-windows-titlebar-height, 40px) !important;',
      '}',
      // Native collapsed CSS moves 应用/编辑 to x=84 to clear the two caption
      // controls it pins there. In rail mode those controls live in the rail,
      // so keep the menus at their expanded-sidebar x (48px). The custom
      // property is read on <html> by the preload menu host; :has() limits the
      // override to our annotated resting rail and lets the native 84px value
      // return on expand or dispose.
      'html[data-windows-titlebar]:has([data-sidebar-collapsed]:not([data-sidebar-drawer]) [data-dsh-strip-root]) {',
      '  --dsh-windows-menu-start: 48px !important;',
      '}',
      // Native Windows .root.collapsed padding is 0. The web rail uses an
      // 18px top inset, but Windows' expanded brandMark sits ~10px higher
      // (below the 40px caption). Start the whole rail at 8px so the whale
      // aligns with the expanded brand AND every control below it keeps the
      // rail's 48px centre-to-centre rhythm (whale -> new session -> panels).
      // Shifting only the toggle up would leave an odd 58px gap above the
      // new-session button.
      WINDOWS_RAIL + ' [data-dsh-strip-root] {',
      '  padding: 8px 10px 6px !important;',
      '}',
      // Native Windows collapses .logoRow to height 0.
      WINDOWS_RAIL + ' [data-dsh-strip-logo-row] {',
      '  height: 36px !important;',
      '  padding: 0 !important;',
      '  margin: 0 0 12px !important;',
      '  justify-content: flex-start !important;',
      '  overflow: visible !important;',
      '}',
      // Native Windows pins the toggle into the caption (fixed, 28px, at 12,6).
      // Give it back the 36px rail button geometry. With the 8px root inset
      // the whale's natural top is ~17px, already on the expanded brand line;
      // JS still measures and writes the exact inline !important top.
      WINDOWS_RAIL + ' [data-sidebar-toggle] {',
      '  position: relative !important;',
      '  top: 0px !important;',
      '  left: auto !important;',
      '  z-index: auto !important;',
      '  flex: none !important;',
      '  width: 36px !important;',
      '  height: 36px !important;',
      '  border-radius: var(--dsw-radius-md) !important;',
      '  color: var(--dsw-alias-label-primary) !important;',
      '}',
      // DSH does not render railMark on Windows. Draw the same whale in the
      // resting rail using the app's own brand geometry and currentColor.
      WINDOWS_RAIL + ' [data-sidebar-toggle]::before {',
      '  content: "";',
      '  display: block;',
      '  flex: none;',
      '  width: ' + WHALE_WIDTH + 'px;',
      '  height: ' + WHALE_HEIGHT.toFixed(2) + 'px;',
      '  background-color: currentColor;',
      '  -webkit-mask-image: ' + WHALE_MASK + ';',
      '  mask-image: ' + WHALE_MASK + ';',
      '  -webkit-mask-repeat: no-repeat;',
      '  mask-repeat: no-repeat;',
      '  -webkit-mask-position: center;',
      '  mask-position: center;',
      '  -webkit-mask-size: ' + WHALE_WIDTH + 'px ' + WHALE_HEIGHT.toFixed(2) + 'px;',
      '  mask-size: ' + WHALE_WIDTH + 'px ' + WHALE_HEIGHT.toFixed(2) + 'px;',
      '}',
      // Resting rail: whale only. Native Windows rule forces .panelIcon inline;
      // this later, more specific !important rule wins and matches the rail.
      WINDOWS_RAIL + ' [data-sidebar-toggle] [class*="panelIcon"],',
      WINDOWS_RAIL + ' [data-sidebar-toggle] > svg {',
      '  display: none !important;',
      '}',
      '@media (hover: hover) {',
      '  ' + WINDOWS_RAIL + ' [data-sidebar-toggle]:hover::before {',
      '    display: none !important;',
      '  }',
      '  ' + WINDOWS_RAIL + ' [data-sidebar-toggle]:hover [class*="panelIcon"],',
      '  ' + WINDOWS_RAIL + ' [data-sidebar-toggle]:hover > svg {',
      '    display: inline !important;',
      '  }',
      '}',
      // Native Windows pins the new-session button into the caption too
      // (fixed, 28px, at 48,6); put the icon back into the rail flow as a 36px
      // button. The existing .collapsed .newSessionRow rules then stack it below
      // the whale.
      WINDOWS_RAIL + ' [data-dsh-strip-new-session] {',
      '  position: relative !important;',
      '  top: auto !important;',
      '  left: auto !important;',
      '  z-index: auto !important;',
      '  flex: none !important;',
      '  width: 36px !important;',
      '  height: 36px !important;',
      '  margin: 0 !important;',
      '  padding: 0 !important;',
      '  border: 0 !important;',
      '  border-radius: var(--dsw-radius-md) !important;',
      '  color: var(--dsw-alias-label-primary) !important;',
      '}',
      // Panel icons are the rail's content. With the track restored, DSH's own
      // .collapsed rules (36px rows) draw them correctly again. Calm the resting
      // state to secondary ink; hover / current page bring the primary ink back.
      WINDOWS_RAIL + ' [data-dsh-strip-panels] {',
      '  display: flex !important;',
      '}',
      WINDOWS_RAIL + ' [data-dsh-strip-panels] button {',
      '  color: var(--dsw-alias-label-secondary) !important;',
      '}',
      '@media (hover: hover) {',
      '  ' + WINDOWS_RAIL + ' [data-dsh-strip-panels] button:hover {',
      '    color: var(--dsw-alias-label-primary) !important;',
      '  }',
      '}',
      WINDOWS_RAIL + ' [data-dsh-strip-panels] button[aria-current="page"] {',
      '  color: var(--dsw-alias-label-primary) !important;',
      '}',
      // Keep the rail deliberately minimal: panel icons + new session + the
      // account/settings launcher. Workspace add/search (regionArea) and extra
      // footer actions (bulk select, plugin commands, declutter arrow) are
      // secondary and remain one hover away in the fully expanded sidebar.
      WINDOWS_RAIL + ' [data-dsh-strip-foot] {',
      '  display: flex !important;',
      '}',
      WINDOWS_RAIL + ' [data-dsh-strip-region],',
      WINDOWS_RAIL + ' [data-dsh-strip-footer-actions] {',
      '  display: none !important;',
      '}',
    ].join('\n')

    function ensureStyle() {
      var existing = document.getElementById(STYLE_ID)
      if (existing !== null) {
        if (existing.textContent !== CSS) existing.textContent = CSS
        return
      }
      var style = document.createElement('style')
      style.id = STYLE_ID
      style.textContent = CSS
      document.head.appendChild(style)
    }

    function isWindows() {
      return document.documentElement.hasAttribute('data-windows-titlebar')
    }

    // Measured diamond positions are per platform: macOS expanded brand top is
    // around 61px, Windows is around 17px relative to the sidebar column.
    var targets = {}
    function targetKey() {
      return isWindows() ? 'dsh-sidebar-strip:win-brand-top' : 'dsh-sidebar-strip:brand-top'
    }
    function getTargetTop() {
      var key = targetKey()
      if (targets[key] === undefined) {
        var value = isWindows() ? 17 : 61
        try {
          var saved = Number(window.localStorage.getItem(key))
          if (saved > 0 && saved < 300) value = saved
        } catch (e) {}
        targets[key] = value
      }
      return targets[key]
    }
    function setTargetTop(value) {
      var key = targetKey()
      targets[key] = value
      try { window.localStorage.setItem(key, String(value)) } catch (e) {}
    }

    var shifted = null
    var shiftedLogo = null
    var retryTimer = null
    var retryAttempts = 0

    /** 收起动画还没稳定时 120ms 后再量；最多 40 次（约 4.8s）。 */
    function scheduleRetry() {
      if (retryTimer !== null) return
      if (retryAttempts >= 40) return
      retryAttempts += 1
      retryTimer = window.setTimeout(function () {
        retryTimer = null
        applyClearance()
      }, 120)
    }

    function cancelRetry() {
      if (retryTimer !== null) window.clearTimeout(retryTimer)
      retryTimer = null
      retryAttempts = 0
    }

    /** Undo the inline offset on the toggle we last moved. */
    function clearShift() {
      if (shifted === null) return
      shifted.style.removeProperty('position')
      shifted.style.removeProperty('top')
      if (shiftedLogo !== null) {
        shiftedLogo.style.removeProperty('-webkit-app-region')
        shiftedLogo = null
      }
      if (shifted.parentElement !== null) shifted.parentElement.style.removeProperty('justify-content')
      shifted = null
    }

    /** 展开时记下 brandMark 的 top 当基准。 */
    function rememberExpandedTarget(col) {
      var brand = col.querySelector('[class*="brandMark"]')
      if (brand === null || brand === undefined) return
      var brandBox = brand.getBoundingClientRect()
      var colBox = col.getBoundingClientRect()
      if (brandBox.width < 1 || brandBox.height < 1) return
      var top = Math.round(brandBox.top - colBox.top)
      if (top > 0 && top < 300 && top !== getTargetTop()) setTargetTop(top)
    }

    function annotate(root, selector, name) {
      var el = root.querySelector(selector)
      if (el !== null && el !== undefined) el.setAttribute('data-dsh-strip-' + name, '')
    }

    /**
     * DSH renders every slot through a display:contents anchor
     * (<div data-slot="sidebar" style="display:contents">). That anchor is
     * sidebarCol.firstElementChild, but padding set on a display:contents box
     * does nothing and the real SidebarRoot keeps its native Windows padding:0
     * (which left every rail icon flush left). Walk from the toggle to the
     * actual root instead: logoRow's parent in SidebarRoot's JSX.
     */
    function sidebarRootOf(col, toggle) {
      if (toggle !== null && toggle !== undefined && toggle.parentElement !== null) {
        var candidate = toggle.parentElement.parentElement
        if (candidate !== null && candidate !== undefined && candidate !== col && candidate.contains(toggle)) {
          return candidate
        }
      }
      // Fallback if a future layout adds a wrapper between logoRow and root:
      // the compiled SidebarRoot class token is "<hash>_root".
      var roots = col.querySelectorAll('[class*="root"]')
      for (var i = 0; i < roots.length; i++) {
        var el = roots[i]
        if (el.querySelector('[data-sidebar-toggle]') !== null && el.querySelector('[class*="panelList"]') !== null) return el
      }
      return null
    }

    /**
     * Tag DSH's current sidebar DOM for the Windows CSS above. Attributes only:
     * every node stays owned by React, and React re-renders that keep the same
     * element keep the attribute too. applyClearance() re-runs after collapse /
     * expand / hover mutations, which re-tags remounted seats.
     */
    function annotateWindowsRail(col, toggle) {
      var root = sidebarRootOf(col, toggle)
      if (root === null) return
      // Drop a stale root tag left on the display:contents slot anchor by an
      // earlier version (or by a module hot-swap without a full page reload).
      var stale = col.querySelectorAll('[data-dsh-strip-root]')
      for (var i = 0; i < stale.length; i++) {
        if (stale[i] !== root) stale[i].removeAttribute('data-dsh-strip-root')
      }
      root.setAttribute('data-dsh-strip-root', '')
      annotate(root, '[class*="logoRow"]', 'logo-row')
      annotate(root, '[class*="panelList"]', 'panels')
      annotate(root, '[class*="regionArea"]', 'region')
      annotate(root, '[class*="footArea"]', 'foot')
      annotate(root, '[class*="footerActions"]', 'footer-actions')
      var newSession = root.querySelector('button[class*="newSession"]')
      if (newSession !== null) newSession.setAttribute('data-dsh-strip-new-session', '')
    }

    function clearAnnotations() {
      var nodes = document.querySelectorAll(
        '[data-dsh-strip-root],[data-dsh-strip-logo-row],[data-dsh-strip-panels],'
        + '[data-dsh-strip-region],[data-dsh-strip-foot],[data-dsh-strip-footer-actions],'
        + '[data-dsh-strip-new-session]'
      )
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].removeAttribute('data-dsh-strip-root')
        nodes[i].removeAttribute('data-dsh-strip-logo-row')
        nodes[i].removeAttribute('data-dsh-strip-panels')
        nodes[i].removeAttribute('data-dsh-strip-region')
        nodes[i].removeAttribute('data-dsh-strip-foot')
        nodes[i].removeAttribute('data-dsh-strip-footer-actions')
        nodes[i].removeAttribute('data-dsh-strip-new-session')
      }
    }

    /**
     * Preserve the inline centre/rightbar tracks while replacing the collapsed
     * first track with 56px. DSH serializes the template as e.g.
     *   "0px minmax(400px, 1fr) minmax(0px, 300px)"
     * so split on top-level whitespace, keeping each function() call intact.
     */
    function syncRestColumns(frame) {
      var inline = frame.style.gridTemplateColumns
      if (!inline) return
      var tokens = inline.match(/[^\s()]+\([^)]*\)|\S+/g)
      if (tokens === null || tokens.length < 3) return
      var rest = tokens.slice(1).join(' ')
      if (frame.style.getPropertyValue(REST_PROP) !== rest) frame.style.setProperty(REST_PROP, rest)
    }

    var frameWatcher = null
    function watchFrame(frame) {
      if (frameWatcher !== null) {
        if (frameWatcher.frame === frame) return
        frameWatcher.observer.disconnect()
        frameWatcher = null
      }
      var observer = new MutationObserver(function () { syncRestColumns(frame) })
      observer.observe(frame, { attributes: true, attributeFilter: ['style'] })
      frameWatcher = { frame: frame, observer: observer }
    }
    function unwatchFrame() {
      if (frameWatcher === null) return
      frameWatcher.observer.disconnect()
      frameWatcher = null
    }

    function applyClearance() {
      var frame = document.querySelector('[data-sidebar-collapsed]:not([data-sidebar-drawer])')
      if (frame === null) {
        unwatchFrame()
        clearShift()
        cancelRetry()
        var openCol = document.querySelector('[class*="sidebarCol"]')
        if (openCol !== null) rememberExpandedTarget(openCol)
        return
      }
      var windows = isWindows()
      if (windows) {
        // Windows-only improvement: keep the inline centre/rightbar tracks DSH
        // wrote. The macOS branch below stays byte-for-byte on the upstream
        // behaviour (hardcoded trailing tracks + original inline measurement).
        syncRestColumns(frame)
        watchFrame(frame)
      } else {
        unwatchFrame()
      }
      var col = frame.firstElementChild
      if (col === null || col === undefined) { clearShift(); return }
      var style = window.getComputedStyle(col)
      if (style.position === 'absolute' || style.position === 'fixed') { clearShift(); return }

      var toggle = col.querySelector('[data-sidebar-toggle]')
      if (windows) annotateWindowsRail(col, toggle)
      if (windows) {
        if (toggle === null || toggle === undefined) { clearShift(); return }
        if (shifted !== null && shifted !== toggle) clearShift()
        shifted = toggle
        // Measure from the natural top: the fallback CSS top is only for the
        // first frame before this runs.
        toggle.style.setProperty('position', 'relative', 'important')
        toggle.style.setProperty('top', '0px', 'important')
        var toggleBox = toggle.getBoundingClientRect()
        var colBox = col.getBoundingClientRect()
        if (toggleBox.width < 1 || toggleBox.height < 1) { scheduleRetry(); return }
        cancelRetry()
        // The ::before whale is a 24 x 17.66 mask centered by the 36px button.
        var whalTop = toggleBox.top + (toggleBox.height - WHALE_HEIGHT) / 2 - colBox.top
        var winDelta = Math.round(getTargetTop() - whalTop)
        // Must be !important: the first-frame CSS rule is !important too, and
        // an inline non-important declaration would lose to it.
        toggle.style.setProperty('top', winDelta + 'px', 'important')
        // logoRow carries data-window-drag; make sure its drag box cannot
        // swallow the toggle once the measured vertical offset is applied.
        var winLogo = col.querySelector('[class*="logoRow"]')
        if (winLogo !== null) {
          winLogo.style.setProperty('-webkit-app-region', 'no-drag')
          shiftedLogo = winLogo
        }
        return
      }

      // 收起后 React 还有 150ms 的 settle（settled 之后才换成 railMark）。
      // railMark 不存在，或者存在但盒子还是 0×0（过渡里），都说明还没稳定：
      // 这时量出来的 top=0，会算出 delta=61 把鲸鱼推下去 —— 也就是「位置有时候往下跑」。
      var rail = col.querySelector('[class*="railMark"]')
      if (rail === null || rail === undefined) { scheduleRetry(); return }
      var railBox = rail.getBoundingClientRect()
      if (railBox.width < 1 || railBox.height < 1) { scheduleRetry(); return }
      cancelRetry()
      if (toggle === null) { clearShift(); return }
      if (shifted !== null && shifted !== toggle) clearShift()
      shifted = toggle
      toggle.style.position = 'relative'
      toggle.style.top = '0px'
      var railTop = rail.getBoundingClientRect().top - col.getBoundingClientRect().top
      var delta = Math.round(getTargetTop() - railTop)
      if (delta !== 0) toggle.style.top = delta + 'px'
      // 收起态 topStrip 是 flex-end（padding 0 12px），toggle 的中心在 66；
      // 下面那列的图标中心在 70（56 宽正中）。居中后两边对上。
      if (toggle.parentElement !== null) toggle.parentElement.style.justifyContent = 'center'
      // logoRow（也带 data-window-drag）在 DOM 里排在 toggle 后面，它自己的 drag 矩形
      // 会把 toggle 的 no-drag 再盖回拖拽区 → 鼠标事件到不了按钮。收起时它只是个
      // 空占位，把它也设成 no-drag。
      var logo = col.querySelector('[class*="logoRow"]')
      if (logo !== null) {
        logo.style.setProperty('-webkit-app-region', 'no-drag')
        shiftedLogo = logo
      }
    }

    var observer = null

    function start() {
      ensureStyle()
      applyClearance()
      if (observer !== null) return
      observer = new MutationObserver(function () {
        ensureStyle()
        retryAttempts = 0
        applyClearance()
      })
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-sidebar-collapsed', 'data-windows-titlebar', 'data-fullscreen', 'data-dsh-rail-hovered', 'data-dsh-rail-closing'],
        subtree: true,
      })
    }

    function stop() {
      if (observer !== null) {
        observer.disconnect()
        observer = null
      }
      unwatchFrame()
      clearShift()
      cancelRetry()
      clearAnnotations()
      var node = document.getElementById(STYLE_ID)
      if (node !== null) node.remove()
    }

    start()

    return {
      apply: start,
      dispose: stop,
    }
  }
