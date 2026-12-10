window.__ModuleLoader__.load({
  id: '@nieee/dsh-aurora-theme',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useState, useSyncExternalStore } = React

    const NS = 'dshAurora'
    const PANEL_ID = 'dsh-aurora'
    const ENABLED_KEY = 'dsh-aurora-theme'
    const ACCENT_KEY = 'dsh-aurora-accent'
    const AURORA_SOURCE = 'dsh-aurora-theme'
    const ACCENT_SOURCE = 'dsh-aurora-accent'
    const BUILTIN = ['light', 'dark', 'system']

    const DICT = {
      en: {
        'panel.label': 'Aurora Theme',
        'panel.title': 'Make DSH yours',
        'panel.subtitle': 'A softer violet-and-indigo look with calmer edges and rounder corners.',
        'section.appearance': 'Appearance',
        'section.accent': 'Accent color',
        'section.preview': 'Style preview',
        'appearance.hint': 'Aurora colors layer on top of Light / Dark / System. Original restores DSH colors; the entry and brand remain until the plugin is disabled.',
        'accent.hint': 'Accent colors apply to buttons, focus rings and selected borders.',
        'preview.hint': 'These controls use the same theme tokens as the rest of DSH.',
        'theme.system': 'Follow system',
        'theme.light': 'Aurora light',
        'theme.dark': 'Aurora dark',
        'theme.original': 'Original',
        'accent.indigo': 'Indigo',
        'accent.rose': 'Rose',
        'accent.teal': 'Teal',
        'preview.primary': 'Primary action',
        'preview.ghost': 'Ghost action',
        'preview.input': 'Type something…',
        'preview.card': 'A card',
        'settings.hint': 'Switch Aurora Light / Aurora Dark here, or open the full theme panel.',
        'settings.openPanel': 'Open panel',
        'settings.original': 'Original',
        'footer.note': 'Your Aurora choice is kept in this browser. DSH’s own Appearance row still controls light / dark / system.'
      },
      zh: {
        'panel.label': '极光主题',
        'panel.title': '定制你的 DSH',
        'panel.subtitle': '更柔和的紫罗兰与靛蓝配色，更安静的边框和更圆润的边角。',
        'section.appearance': '外观',
        'section.accent': '强调色',
        'section.preview': '样式预览',
        'appearance.hint': '极光配色叠加在浅色 / 深色 / 跟随系统之上；「原版」只恢复 DSH 原配色，入口和品牌需停用插件才会消失。',
        'accent.hint': '强调色会应用到按钮、焦点环和选中边框。',
        'preview.hint': '下面的控件与 DSH 其他界面使用同一套主题变量。',
        'theme.system': '跟随系统',
        'theme.light': '极光浅色',
        'theme.dark': '极光深色',
        'theme.original': '原版',
        'accent.indigo': '靛蓝',
        'accent.rose': '玫瑰',
        'accent.teal': '青绿',
        'preview.primary': '主要操作',
        'preview.ghost': '次要操作',
        'preview.input': '输入一些内容…',
        'preview.card': '一张卡片',
        'settings.hint': '在这里切换极光浅色 / 极光深色，或打开完整主题面板。',
        'settings.openPanel': '打开面板',
        'settings.original': '原版',
        'footer.note': '你的极光选择保存在当前浏览器。DSH 内置的外观选项仍控制浅色 / 深色 / 跟随系统。'
      }
    }

    const FONT_STACK = 'ui-rounded, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif'

    const AURORA_TOKENS = {
      '--dsw-alias-bg-base': { light: '#f4f3fb', dark: '#141326' },
      '--dsw-alias-bg-layer-1': { light: '#ffffff', dark: '#1b1a30' },
      '--dsw-alias-bg-layer-2': { light: '#f7f6fd', dark: '#242343' },
      '--dsw-alias-bg-overlay': { light: '#ffffff', dark: '#1f1e38' },
      '--dsw-specific-sidebar-fill': { light: '#ecebfa', dark: '#181730' },
      '--dsw-alias-border-l1': { light: 'rgba(83, 76, 150, 0.10)', dark: 'rgba(196, 190, 255, 0.10)' },
      '--dsw-alias-border-l2': { light: 'rgba(83, 76, 150, 0.18)', dark: 'rgba(196, 190, 255, 0.20)' },
      '--dsw-alias-border-l3': { light: 'rgba(83, 76, 150, 0.26)', dark: 'rgba(196, 190, 255, 0.28)' },
      '--dsw-alias-border-l4': { light: 'rgba(83, 76, 150, 0.36)', dark: 'rgba(196, 190, 255, 0.38)' },
      '--dsw-alias-border-selected': { light: '#7b6cf0', dark: '#a99cff' },
      '--dsw-alias-brand-primary': { light: '#3d337f', dark: '#b9adff' },
      '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: '#5b4fe8', dark: '#5b4fe8' },
      '--dsw-alias-brand-text': { light: '#3d337f', dark: '#b9adff' },
      '--dsw-alias-label-primary': { light: '#1e1c39', dark: '#f3f1ff' },
      '--dsw-alias-label-secondary': { light: '#5f5d7d', dark: '#b7b4d6' },
      '--dsw-alias-label-on-color': { light: '#ffffff', dark: '#ffffff' },
      '--dsw-alias-state-business-primary': { light: '#5b4fe8', dark: '#9b8cff' },
      '--dsw-alias-interactive-bg-hover': { light: 'rgba(91, 79, 232, 0.09)', dark: 'rgba(169, 156, 255, 0.14)' },
      '--dsw-alias-bg-module-platform': { light: 'rgba(91, 79, 232, 0.12)', dark: 'rgba(169, 156, 255, 0.16)' },
      '--dsw-alias-card-fill': { light: '#f4f2ff', dark: '#242242' },
      '--dsw-alias-card-fill-hover': { light: '#eae7ff', dark: '#2e2b52' },
      '--dsw-alias-card-tile-fill': { light: '#ffffff', dark: '#1b1a30' },
      '--dsw-focus-ring-color': { light: '#6c5ce7', dark: '#a99cff' },
      '--dsh-aurora-accent-soft': { light: '#128577', dark: '#177e73' },
      '--dsh-aurora-font': { light: FONT_STACK, dark: FONT_STACK },
      '--dsw-radius-xs': { light: '6px', dark: '6px' },
      '--dsw-radius-sm': { light: '10px', dark: '10px' },
      '--dsw-radius-md': { light: '14px', dark: '14px' },
      '--dsw-radius-lg': { light: '18px', dark: '18px' },
      '--dsw-radius-xl': { light: '24px', dark: '24px' },
      '--dsw-radius-panel': { light: '30px', dark: '30px' }
    }

    const ACCENTS = {
      indigo: {
        '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: '#5b4fe8', dark: '#5b4fe8' },
        '--dsw-alias-brand-primary': { light: '#3d337f', dark: '#b9adff' },
        '--dsw-alias-label-on-color': { light: '#ffffff', dark: '#ffffff' },
        '--dsw-alias-border-selected': { light: '#7b6cf0', dark: '#a99cff' },
        '--dsw-focus-ring-color': { light: '#6c5ce7', dark: '#a99cff' },
        '--dsw-alias-interactive-bg-hover': { light: 'rgba(91, 79, 232, 0.09)', dark: 'rgba(169, 156, 255, 0.14)' },
        '--dsw-alias-bg-module-platform': { light: 'rgba(91, 79, 232, 0.12)', dark: 'rgba(169, 156, 255, 0.16)' }
      },
      rose: {
        '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: '#c2255c', dark: '#c2255c' },
        '--dsw-alias-brand-primary': { light: '#8f1d47', dark: '#ff8fb1' },
        '--dsw-alias-label-on-color': { light: '#ffffff', dark: '#ffffff' },
        '--dsw-alias-border-selected': { light: '#d6336c', dark: '#ff8fb1' },
        '--dsw-focus-ring-color': { light: '#c2255c', dark: '#ff8fb1' },
        '--dsw-alias-interactive-bg-hover': { light: 'rgba(214, 51, 108, 0.09)', dark: 'rgba(255, 143, 177, 0.14)' },
        '--dsw-alias-bg-module-platform': { light: 'rgba(214, 51, 108, 0.12)', dark: 'rgba(255, 143, 177, 0.16)' }
      },
      teal: {
        '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: '#0f8b80', dark: '#0f8b80' },
        '--dsw-alias-brand-primary': { light: '#0b6b63', dark: '#5ee0cf' },
        '--dsw-alias-label-on-color': { light: '#ffffff', dark: '#ffffff' },
        '--dsw-alias-border-selected': { light: '#0f9b8e', dark: '#5ee0cf' },
        '--dsw-focus-ring-color': { light: '#0f8b80', dark: '#5ee0cf' },
        '--dsw-alias-interactive-bg-hover': { light: 'rgba(15, 155, 142, 0.09)', dark: 'rgba(94, 224, 207, 0.14)' },
        '--dsw-alias-bg-module-platform': { light: 'rgba(15, 155, 142, 0.12)', dark: 'rgba(94, 224, 207, 0.16)' }
      }
    }

    const ACCENT_SWATCH = { indigo: '#5b4fe8', rose: '#c2255c', teal: '#0f8b80' }

    const CSS = `
.dshaurora-page{box-sizing:border-box;width:100%;min-height:100%;padding:32px 40px 64px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:var(--dsh-aurora-font,var(--dsw-font-family))}
.dshaurora-wrap{max-width:880px;margin:0 auto;display:flex;flex-direction:column;gap:24px}
.dshaurora-hero{position:relative;overflow:hidden;border-radius:var(--dsw-radius-panel);padding:28px 32px;color:var(--dsw-alias-label-on-color);background:var(--dsw-alias-brand-primary-new-colorprimary-new-color)}
.dshaurora-hero:after{content:"";position:absolute;right:-40px;top:-60px;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.16)}
.dshaurora-eyebrow{position:relative;font-size:12px;line-height:18px;letter-spacing:.12em;text-transform:uppercase;opacity:.85}
.dshaurora-title{position:relative;margin:8px 0 4px;font-size:26px;line-height:34px;font-weight:600}
.dshaurora-subtitle{position:relative;margin:0;font-size:14px;line-height:22px;opacity:.92}
.dshaurora-section{display:flex;flex-direction:column;gap:12px}
.dshaurora-section-head{display:flex;flex-direction:column;gap:2px}
.dshaurora-section-title{font-size:15px;line-height:22px;font-weight:600}
.dshaurora-section-hint{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.dshaurora-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
.dshaurora-card{box-sizing:border-box;display:flex;flex-direction:column;gap:10px;min-width:0;padding:14px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}
.dshaurora-card:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dshaurora-card--active{border-color:var(--dsw-alias-border-selected);background:var(--dsw-alias-bg-module-platform)}
.dshaurora-card-label{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;line-height:20px}
.dshaurora-check{font-size:14px;color:var(--dsw-alias-brand-primary)}
.dshaurora-swatch{display:flex;align-items:center;gap:8px;height:34px;border-radius:var(--dsw-radius-sm);padding:0 10px}
.dshaurora-swatch-dot{width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 0 0 1px rgba(0,0,0,.08)}
.dshaurora-swatch-line{width:52px;height:7px;border-radius:4px;background:rgba(255,255,255,.72)}
.dshaurora-swatch--system{background:linear-gradient(135deg,#f4f3fb 50%,#1b1a30 50%)}
.dshaurora-swatch--light{background:linear-gradient(135deg,#f4f3fb,#ecebfa)}
.dshaurora-swatch--dark{background:linear-gradient(135deg,#1b1a30,#242343)}
.dshaurora-swatch--original{background:linear-gradient(135deg,#e9edf5 50%,#33384a 50%)}
.dshaurora-accents{display:flex;flex-wrap:wrap;gap:10px}
.dshaurora-accent{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:20px;cursor:pointer}
.dshaurora-accent:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dshaurora-accent--active{border-color:var(--dsw-alias-border-selected);background:var(--dsw-alias-bg-module-platform)}
.dshaurora-dot{width:14px;height:14px;border-radius:50%;display:inline-block}
.dshaurora-preview{display:flex;flex-direction:column;gap:16px;padding:20px;border:1px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-xl);background:var(--dsw-alias-card-fill)}
.dshaurora-preview-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.dshaurora-input{box-sizing:border-box;flex:1 1 220px;min-width:0;padding:9px 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:20px}
.dshaurora-input::placeholder{color:var(--dsw-alias-label-secondary)}
.dshaurora-btn{padding:8px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:20px;cursor:pointer}
.dshaurora-btn:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dshaurora-btn--primary{border-color:transparent;background:var(--dsw-alias-brand-primary-new-colorprimary-new-color);color:var(--dsw-alias-label-on-color)}
.dshaurora-chip{padding:6px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-card-tile-fill);color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
.dshaurora-footer{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.dshaurora-settings{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding:14px 0}
.dshaurora-settings-text{display:flex;flex-direction:column;gap:2px;min-width:0}
.dshaurora-settings-title{font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary)}
.dshaurora-settings-desc{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.dshaurora-settings-actions{display:flex;flex-wrap:wrap;gap:8px}
.dshaurora-small{padding:6px 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:18px;cursor:pointer}
.dshaurora-small:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dshaurora-small[aria-pressed="true"]{border-color:var(--dsw-alias-border-selected);background:var(--dsw-alias-bg-module-platform)}
.dshaurora-entry{display:inline-flex;align-items:center;justify-content:center;color:var(--dsw-alias-brand-primary)}
.dshaurora-entry--active{color:var(--dsw-alias-border-selected)}
.dshaurora-entry svg{display:block}
.dshaurora-brand{display:inline-flex;align-items:center;gap:6px;color:var(--dsw-alias-brand-primary);font-family:var(--dsh-aurora-font,var(--dsw-font-family));font-size:15px;font-weight:600;letter-spacing:.01em}
`

    function readStored(key) {
      try { return localStorage.getItem(key) } catch { return null }
    }

    function writeStored(key, value) {
      try {
        if (value === null) localStorage.removeItem(key)
        else localStorage.setItem(key, value)
      } catch { /* storage is optional */ }
    }

    function disposeLayer(ref) {
      const off = ref.value
      ref.value = null
      if (off) off()
    }

    function makeLayers() {
      return { aurora: { value: null }, accent: { value: null } }
    }

    function applyLayers(ctx, layers, enabled, name) {
      disposeLayer(layers.aurora)
      disposeLayer(layers.accent)
      if (!enabled) return
      layers.aurora.value = ctx.theme.overrideTokens(AURORA_SOURCE, AURORA_TOKENS)
      layers.accent.value = ctx.theme.overrideTokens(ACCENT_SOURCE, ACCENTS[name] || ACCENTS.indigo)
    }

    function setEnabled(ctx, layers, enabled, name) {
      try {
        applyLayers(ctx, layers, enabled, name)
        writeStored(ENABLED_KEY, enabled ? 'on' : 'off')
      } catch { /* keep the previous look if a layer is rejected */ }
    }

    function applyAccent(ctx, layers, name) {
      const chosen = ACCENTS[name] ? name : 'indigo'
      writeStored(ACCENT_KEY, chosen)
      if (readStored(ENABLED_KEY) === 'off') return
      try {
        disposeLayer(layers.accent)
        layers.accent.value = ctx.theme.overrideTokens(ACCENT_SOURCE, ACCENTS[chosen])
      } catch { /* keep the previous accent */ }
    }

    function chooseLook(ctx, layers, id) {
      if (BUILTIN.indexOf(id) >= 0) ctx.theme.setTheme(id)
      if (readStored(ENABLED_KEY) === 'off') setEnabled(ctx, layers, true, readStored(ACCENT_KEY) || 'indigo')
    }

    function useThemeSnapshot(ctx) {
      const subscribe = useCallback(cb => ctx.on('theme/change', cb), [ctx])
      const getSnapshot = useCallback(() => ctx.theme.getTheme(), [ctx])
      return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
    }

    function useLocaleRevision(ctx) {
      const [, force] = useState(0)
      useEffect(() => ctx.locale.subscribe(() => force(value => value + 1)), [ctx])
    }

    function PanelIcon({ size, active }) {
      const s = size || 18
      return h('span', { className: 'dshaurora-entry' + (active ? ' dshaurora-entry--active' : ''), 'aria-hidden': 'true' },
        h('svg', { width: s, height: s, viewBox: '0 0 24 24', fill: 'none' },
          h('path', { d: 'M3 17.5C3 11.7 7.7 7 13.5 7c1.7 0 3.3.4 4.7 1.1C16.5 14.1 11.3 18 3 17.5Z', fill: 'currentColor', opacity: '.85' }),
          h('path', { d: 'M3 20c2.9-6.1 8.4-10 15.4-10 1 0 2 .1 2.9.4-2.8 5.5-7.8 9.3-16.1 9.6Z', fill: 'currentColor' })
        )
      )
    }

    function BrandMark({ size }) {
      const s = size || 24
      return h('span', { className: 'dshaurora-entry', 'aria-hidden': 'true' },
        h('svg', { width: s, height: s, viewBox: '0 0 24 24', fill: 'none' },
          h('path', { d: 'M3.5 16.8C3.5 10.5 8.5 5.5 14.8 5.5c1.5 0 2.9.3 4.2.9-2.1 7-8 12-13.2 12Z', fill: 'var(--dsw-alias-brand-primary-new-colorprimary-new-color)' }),
          h('path', { d: 'M3.5 19.5c2.7-5.8 8-9.6 14.5-9.6 1 0 1.9.1 2.8.3-2.4 5.1-7.2 8.7-15 9.3Z', fill: 'var(--dsh-aurora-accent-soft)' })
        )
      )
    }

    function BrandName() {
      return h('span', { className: 'dshaurora-brand' }, 'Aurora')
    }

    function MainPanel({ ctx, layers }) {
      const snap = useThemeSnapshot(ctx)
      useLocaleRevision(ctx)
      const t = ctx.locale.bind(NS)
      const enabled = readStored(ENABLED_KEY) !== 'off'
      const [accent, setAccent] = useState(() => {
        const saved = readStored(ACCENT_KEY)
        return ACCENTS[saved] ? saved : 'indigo'
      })
      const [previewText, setPreviewText] = useState('')
      const looks = [
        { id: 'system', label: t('theme.system'), swatch: 'system' },
        { id: 'light', label: t('theme.light'), swatch: 'light' },
        { id: 'dark', label: t('theme.dark'), swatch: 'dark' },
        { id: 'original', label: t('theme.original'), swatch: 'original' }
      ]

      const activeLook = !enabled ? 'original' : snap.preference

      return h('div', { className: 'dshaurora-page' },
        h('div', { className: 'dshaurora-wrap' },
          h('div', { className: 'dshaurora-hero' },
            h('div', { className: 'dshaurora-eyebrow' }, t('panel.label')),
            h('h1', { className: 'dshaurora-title' }, t('panel.title')),
            h('p', { className: 'dshaurora-subtitle' }, t('panel.subtitle'))
          ),
          h('section', { className: 'dshaurora-section' },
            h('div', { className: 'dshaurora-section-head' },
              h('span', { className: 'dshaurora-section-title' }, t('section.appearance')),
              h('span', { className: 'dshaurora-section-hint' }, t('appearance.hint'))
            ),
            h('div', { className: 'dshaurora-grid' }, looks.map(item =>
              h('button', {
                type: 'button',
                key: item.id,
                className: 'dshaurora-card' + (activeLook === item.id ? ' dshaurora-card--active' : ''),
                'aria-pressed': activeLook === item.id,
                onClick: () => {
                  if (item.id === 'original') setEnabled(ctx, layers, false, accent)
                  else chooseLook(ctx, layers, item.id)
                }
              },
                h('span', { className: 'dshaurora-swatch dshaurora-swatch--' + item.swatch, 'aria-hidden': 'true' },
                  h('span', { className: 'dshaurora-swatch-dot' }),
                  h('span', { className: 'dshaurora-swatch-line' })
                ),
                h('span', { className: 'dshaurora-card-label' }, item.label,
                  activeLook === item.id ? h('span', { className: 'dshaurora-check', 'aria-hidden': 'true' }, '✓') : null
                )
              )
            ))
          ),
          h('section', { className: 'dshaurora-section' },
            h('div', { className: 'dshaurora-section-head' },
              h('span', { className: 'dshaurora-section-title' }, t('section.accent')),
              h('span', { className: 'dshaurora-section-hint' }, t('accent.hint'))
            ),
            h('div', { className: 'dshaurora-accents' }, Object.keys(ACCENTS).map(name =>
              h('button', {
                type: 'button',
                key: name,
                className: 'dshaurora-accent' + (accent === name ? ' dshaurora-accent--active' : ''),
                'aria-pressed': accent === name,
                onClick: () => { setAccent(name); applyAccent(ctx, layers, name) }
              },
                h('span', { className: 'dshaurora-dot', style: { background: ACCENT_SWATCH[name] }, 'aria-hidden': 'true' }),
                t('accent.' + name)
              )
            ))
          ),
          h('section', { className: 'dshaurora-section' },
            h('div', { className: 'dshaurora-section-head' },
              h('span', { className: 'dshaurora-section-title' }, t('section.preview')),
              h('span', { className: 'dshaurora-section-hint' }, t('preview.hint'))
            ),
            h('div', { className: 'dshaurora-preview' },
              h('div', { className: 'dshaurora-preview-row' },
                h('input', {
                  className: 'dshaurora-input', type: 'text', placeholder: t('preview.input'),
                  'aria-label': t('preview.input'), value: previewText,
                  onChange: event => setPreviewText(event.target.value)
                }),
                h('button', { type: 'button', className: 'dshaurora-btn dshaurora-btn--primary', onClick: () => setPreviewText(t('preview.primary')) }, t('preview.primary')),
                h('button', { type: 'button', className: 'dshaurora-btn', onClick: () => setPreviewText(t('preview.ghost')) }, t('preview.ghost'))
              ),
              h('div', { className: 'dshaurora-preview-row' },
                h('span', { className: 'dshaurora-chip' }, previewText || t('preview.card')),
                h('span', { className: 'dshaurora-chip' }, t('section.preview'))
              )
            )
          ),
          h('div', { className: 'dshaurora-footer' }, t('footer.note'))
        )
      )
    }

    function SettingsRow({ ctx, layers, t: providedT }) {
      useLocaleRevision(ctx)
      const snapshot = useThemeSnapshot(ctx)
      const t = providedT || ctx.locale.bind(NS)
      const enabled = readStored(ENABLED_KEY) !== 'off'
      const select = looked => chooseLook(ctx, layers, looked)
      const useOriginal = () => setEnabled(ctx, layers, false, readStored(ACCENT_KEY) || 'indigo')
      return h('div', { className: 'dshaurora-settings' },
        h('div', { className: 'dshaurora-settings-text' },
          h('span', { className: 'dshaurora-settings-title' }, t('panel.label')),
          h('span', { className: 'dshaurora-settings-desc' }, t('settings.hint'))
        ),
        h('div', { className: 'dshaurora-settings-actions' },
          h('button', {
            type: 'button', className: 'dshaurora-small',
            'aria-pressed': enabled && snapshot.preference === 'light',
            onClick: () => select('light')
          }, t('theme.light')),
          h('button', {
            type: 'button', className: 'dshaurora-small',
            'aria-pressed': enabled && snapshot.preference === 'dark',
            onClick: () => select('dark')
          }, t('theme.dark')),
          h('button', {
            type: 'button', className: 'dshaurora-small',
            'aria-pressed': !enabled,
            onClick: useOriginal
          }, t('settings.original')),
          h('button', { type: 'button', className: 'dshaurora-small', onClick: () => ctx.layout.selectPanel(PANEL_ID) }, t('settings.openPanel'))
        )
      )
    }

    return {
      inject: ['slots', 'locale', 'theme', 'layout'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(NS, { en: DICT.en, zh: DICT.zh }),
          'aurora: dictionaries'
        )

        ctx.effect(() => {
          if (typeof document === 'undefined') return
          const style = document.createElement('style')
          style.dataset.plugin = '@nieee/dsh-aurora-theme'
          style.textContent = CSS
          document.head.appendChild(style)
          return () => style.remove()
        }, 'aurora: styles')

        const layers = makeLayers()
        ctx.effect(() => {
          const savedAccent = readStored(ACCENT_KEY)
          const name = ACCENTS[savedAccent] ? savedAccent : 'indigo'
          try { applyLayers(ctx, layers, readStored(ENABLED_KEY) !== 'off', name) } catch { /* leave host theme untouched on error */ }
          return () => {
            disposeLayer(layers.aurora)
            disposeLayer(layers.accent)
          }
        }, 'aurora: token layers')

        ctx.slots.inject('main', () => ctx.slots.register(
          { name: 'main', key: PANEL_ID },
          () => h(MainPanel, { ctx, layers })
        ))

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
          {
            name: 'sidebar.panellist',
            id: PANEL_ID,
            order: 20,
            label: () => ctx.locale.bind(NS)('panel.label')
          },
          PanelIcon
        ))

        ctx.slots.inject('settings.general.item', () => ctx.slots.register(
          { name: 'settings.general.item', id: 'dsh-aurora', order: 12, locale: NS },
          props => h(SettingsRow, { ...props, ctx, layers })
        ))

        ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register(
          { name: 'sidebar.brand.mark', id: 'dsh-aurora-mark' },
          BrandMark
        ))

        ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register(
          { name: 'sidebar.brand.name', id: 'dsh-aurora-name' },
          BrandName
        ))
      }
    }
  }
})
