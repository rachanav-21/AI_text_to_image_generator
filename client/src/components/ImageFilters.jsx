import React, { useState, useRef, useCallback } from 'react'

/* ═══════════════════════════════════════════════════════════
   PRESETS  – 20 professional looks
═══════════════════════════════════════════════════════════ */
const PRESETS = [
    {
        name: 'Original', icon: '🖼️', category: 'Basic',
        filters: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Vivid', icon: '🌈', category: 'Basic',
        filters: { brightness: 108, contrast: 125, saturation: 170, hue: 0, blur: 0, sepia: 0, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Cinematic', icon: '🎬', category: 'Creative',
        filters: { brightness: 88, contrast: 130, saturation: 75, hue: 0, blur: 0, sepia: 15, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Vintage', icon: '📷', category: 'Retro',
        filters: { brightness: 90, contrast: 88, saturation: 65, hue: 10, blur: 0, sepia: 55, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Noir', icon: '🎞️', category: 'Retro',
        filters: { brightness: 85, contrast: 140, saturation: 0, hue: 0, blur: 0, sepia: 0, grayscale: 100, invert: 0, opacity: 100 },
    },
    {
        name: 'Faded', icon: '🌫️', category: 'Retro',
        filters: { brightness: 112, contrast: 82, saturation: 70, hue: 0, blur: 0, sepia: 20, grayscale: 10, invert: 0, opacity: 100 },
    },
    {
        name: 'Golden Hour', icon: '🌅', category: 'Warm',
        filters: { brightness: 108, contrast: 105, saturation: 130, hue: 25, blur: 0, sepia: 30, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Warm Glow', icon: '🔥', category: 'Warm',
        filters: { brightness: 106, contrast: 98, saturation: 118, hue: 15, blur: 0, sepia: 18, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Autumn', icon: '🍂', category: 'Warm',
        filters: { brightness: 96, contrast: 110, saturation: 90, hue: 20, blur: 0, sepia: 35, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Arctic', icon: '🧊', category: 'Cool',
        filters: { brightness: 105, contrast: 108, saturation: 90, hue: 200, blur: 0, sepia: 0, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Teal & Orange', icon: '🦚', category: 'Cool',
        filters: { brightness: 98, contrast: 118, saturation: 140, hue: 185, blur: 0, sepia: 0, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Moonlight', icon: '🌙', category: 'Cool',
        filters: { brightness: 80, contrast: 105, saturation: 60, hue: 220, blur: 0, sepia: 0, grayscale: 20, invert: 0, opacity: 100 },
    },
    {
        name: 'Dreamy', icon: '✨', category: 'Artistic',
        filters: { brightness: 115, contrast: 85, saturation: 78, hue: 0, blur: 1.5, sepia: 8, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Pop Art', icon: '🎨', category: 'Artistic',
        filters: { brightness: 112, contrast: 145, saturation: 250, hue: 0, blur: 0, sepia: 0, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Sketch', icon: '✏️', category: 'Artistic',
        filters: { brightness: 130, contrast: 150, saturation: 0, hue: 0, blur: 0, sepia: 0, grayscale: 100, invert: 0, opacity: 100 },
    },
    {
        name: 'Fade Out', icon: '🌁', category: 'Artistic',
        filters: { brightness: 120, contrast: 75, saturation: 60, hue: 0, blur: 0, sepia: 10, grayscale: 0, invert: 0, opacity: 85 },
    },
    {
        name: 'Negative', icon: '🔄', category: 'Artistic',
        filters: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0, invert: 100, opacity: 100 },
    },
    {
        name: 'Cross Process', icon: '🔬', category: 'Creative',
        filters: { brightness: 105, contrast: 130, saturation: 160, hue: 30, blur: 0, sepia: 10, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'HDR', icon: '🎆', category: 'Creative',
        filters: { brightness: 95, contrast: 160, saturation: 140, hue: 0, blur: 0, sepia: 0, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Matte', icon: '🖤', category: 'Creative',
        filters: { brightness: 105, contrast: 90, saturation: 80, hue: 0, blur: 0, sepia: 5, grayscale: 15, invert: 0, opacity: 100 },
    },
    {
        name: 'Lo-fi', icon: '📻', category: 'Retro',
        filters: { brightness: 95, contrast: 95, saturation: 85, hue: 5, blur: 0, sepia: 25, grayscale: 0, invert: 0, opacity: 100 },
    },
    {
        name: 'Soft Glow', icon: '💫', category: 'Warm',
        filters: { brightness: 118, contrast: 88, saturation: 105, hue: 0, blur: 2, sepia: 12, grayscale: 0, invert: 0, opacity: 100 },
    },
]

const PRESET_CATEGORIES = ['All', 'Basic', 'Warm', 'Cool', 'Retro', 'Artistic', 'Creative']

/* ═══════════════════════════════════════════════════════════
   BACKGROUNDS
═══════════════════════════════════════════════════════════ */
const BG_PRESETS = [
    { name: 'None', value: 'transparent', preview: '#e5e7eb' },
    { name: 'Black', value: '#000000', preview: '#000000' },
    { name: 'White', value: '#ffffff', preview: '#ffffff' },
    { name: 'Dark', value: '#1a1a2e', preview: '#1a1a2e' },
    { name: 'Slate', value: '#334155', preview: '#334155' },
    { name: 'Sunset', value: 'linear-gradient(135deg,#f093fb,#f5576c)', preview: 'linear-gradient(135deg,#f093fb,#f5576c)' },
    { name: 'Ocean', value: 'linear-gradient(135deg,#4facfe,#00f2fe)', preview: 'linear-gradient(135deg,#4facfe,#00f2fe)' },
    { name: 'Forest', value: 'linear-gradient(135deg,#43e97b,#38f9d7)', preview: 'linear-gradient(135deg,#43e97b,#38f9d7)' },
    { name: 'Gold', value: 'linear-gradient(135deg,#f6d365,#fda085)', preview: 'linear-gradient(135deg,#f6d365,#fda085)' },
    { name: 'Neon', value: 'linear-gradient(135deg,#a18cd1,#fbc2eb)', preview: 'linear-gradient(135deg,#a18cd1,#fbc2eb)' },
    { name: 'Midnight', value: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', preview: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)' },
    { name: 'Aurora', value: 'linear-gradient(135deg,#00c3ff,#ffff1c)', preview: 'linear-gradient(135deg,#00c3ff,#ffff1c)' },
    { name: 'Rose', value: 'linear-gradient(135deg,#fccb90,#d57eeb)', preview: 'linear-gradient(135deg,#fccb90,#d57eeb)' },
    { name: 'Deep Sea', value: 'linear-gradient(135deg,#093028,#237a57)', preview: 'linear-gradient(135deg,#093028,#237a57)' },
    { name: 'Flamingo', value: 'linear-gradient(135deg,#f7971e,#ffd200)', preview: 'linear-gradient(135deg,#f7971e,#ffd200)' },
    { name: 'Galaxy', value: 'linear-gradient(135deg,#200122,#6f0000)', preview: 'linear-gradient(135deg,#200122,#6f0000)' },
]

/* ═══════════════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════════════ */
const TABS = [
    { id: 'presets', label: 'Presets', icon: '✨' },
    { id: 'adjust', label: 'Adjust', icon: '🎛️' },
    { id: 'bg', label: 'Background', icon: '🎨' },
    { id: 'effects', label: 'Effects', icon: '🌟' },
]

/* ═══════════════════════════════════════════════════════════
   SUB-COMPONENTS
═══════════════════════════════════════════════════════════ */
const Slider = ({ label, emoji, value, min, max, unit = '%', step = 1, onChange }) => (
    <div className="pf-slider-row">
        <div className="pf-slider-header">
            <span className="pf-slider-label">{emoji} {label}</span>
            <span className="pf-slider-val">{value}{unit}</span>
        </div>
        <div className="pf-track-wrap">
            <input
                type="range" min={min} max={max} step={step} value={value}
                onChange={e => onChange(Number(e.target.value))}
                className="pf-range"
            />
        </div>
    </div>
)

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════ */
const ImageFilters = ({ image, onDownload }) => {
    const defaultFilters = PRESETS[0].filters
    const [filters, setFilters] = useState(defaultFilters)
    const [bg, setBg] = useState('transparent')
    const [customBg, setCustomBg] = useState('#ffffff')
    const [activePreset, setActivePreset] = useState('Original')
    const [activeBg, setActiveBg] = useState('None')
    const [activeTab, setActiveTab] = useState('presets')
    const [presetCat, setPresetCat] = useState('All')
    const [vignette, setVignette] = useState(0)
    const [sharpen, setSharpen] = useState(false)
    const [filmGrain, setFilmGrain] = useState(false)
    const [cornerStyle, setCornerStyle] = useState('none') // none | sm | md | lg | circle
    const [border, setBorder] = useState({ width: 0, color: '#ffffff' })
    const canvasRef = useRef(null)

    /* Build CSS filter string */
    const cssFilter = [
        `brightness(${filters.brightness}%)`,
        `contrast(${filters.contrast}%)`,
        `saturate(${filters.saturation}%)`,
        `hue-rotate(${filters.hue}deg)`,
        `blur(${filters.blur}px)`,
        `sepia(${filters.sepia}%)`,
        `grayscale(${filters.grayscale}%)`,
        `invert(${filters.invert}%)`,
        `opacity(${filters.opacity}%)`,
        sharpen ? 'saturate(110%) contrast(110%)' : '',
    ].filter(Boolean).join(' ')

    const borderRadiusMap = { none: '0px', sm: '8px', md: '16px', lg: '24px', circle: '50%' }
    const imgRadius = borderRadiusMap[cornerStyle] || '0px'

    const setFilter = (key, val) => {
        setFilters(p => ({ ...p, [key]: val }))
        setActivePreset('Custom')
    }

    const applyPreset = (p) => { setFilters(p.filters); setActivePreset(p.name) }

    const applyBg = (b) => { setBg(b.value); setActiveBg(b.name) }

    const filteredPresets = presetCat === 'All' ? PRESETS : PRESETS.filter(p => p.category === presetCat)

    /* ── Canvas download ── */
    const downloadFiltered = useCallback(() => {
        const img = new window.Image()
        img.crossOrigin = 'anonymous'
        img.src = image
        img.onload = () => {
            const pad = border.width * 2
            const canvas = canvasRef.current
            canvas.width = img.naturalWidth + pad
            canvas.height = img.naturalHeight + pad
            const ctx = canvas.getContext('2d')

            // Background
            if (bg !== 'transparent') {
                if (bg.startsWith('linear-gradient')) {
                    const stops = bg.match(/#[0-9a-fA-F]{3,6}/g) || ['#000', '#fff']
                    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
                    stops.forEach((c, i) => grad.addColorStop(i / Math.max(stops.length - 1, 1), c))
                    ctx.fillStyle = grad
                } else {
                    ctx.fillStyle = bg
                }
                ctx.fillRect(0, 0, canvas.width, canvas.height)
            }

            // Border
            if (border.width > 0) {
                ctx.strokeStyle = border.color
                ctx.lineWidth = border.width * 2
                ctx.strokeRect(0, 0, canvas.width, canvas.height)
            }

            // Apply filters
            ctx.filter = cssFilter
            ctx.drawImage(img, pad / 2, pad / 2)

            // Vignette overlay
            if (vignette > 0) {
                ctx.filter = 'none'
                const vg = ctx.createRadialGradient(
                    canvas.width / 2, canvas.height / 2, canvas.width * 0.3,
                    canvas.width / 2, canvas.height / 2, canvas.width * 0.8,
                )
                vg.addColorStop(0, 'rgba(0,0,0,0)')
                vg.addColorStop(1, `rgba(0,0,0,${vignette / 100})`)
                ctx.fillStyle = vg
                ctx.fillRect(0, 0, canvas.width, canvas.height)
            }

            const link = document.createElement('a')
            link.download = 'imagify-filtered.png'
            link.href = canvas.toDataURL('image/png')
            link.click()
        }
        img.onerror = () => { if (onDownload) onDownload() }
    }, [image, bg, cssFilter, vignette, border, onDownload])

    /* ──────────────────────────────────────────────────────── */
    return (
        <div className="pf-root">
            <canvas ref={canvasRef} style={{ display: 'none' }} />

            {/* ── LEFT: image preview ── */}
            <div className="pf-preview-col">
                <div
                    className="pf-preview-wrap"
                    style={{
                        background: bg === 'transparent' ? undefined : bg,
                        border: border.width > 0 ? `${border.width}px solid ${border.color}` : 'none',
                        borderRadius: imgRadius === '50%' ? '50%' : '16px',
                        padding: bg === 'transparent' && border.width === 0 ? '0' : '12px',
                    }}
                >
                    {/* Vignette */}
                    <div style={{ position: 'relative', display: 'inline-block' }}>
                        <img
                            src={image}
                            alt="Generated"
                            className="pf-img"
                            style={{
                                filter: cssFilter,
                                borderRadius: imgRadius,
                                transition: 'filter 0.25s, border-radius 0.25s',
                                display: 'block',
                            }}
                        />
                        {vignette > 0 && (
                            <div
                                style={{
                                    position: 'absolute', inset: 0,
                                    borderRadius: imgRadius,
                                    background: `radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,${vignette / 100}) 100%)`,
                                    pointerEvents: 'none',
                                }}
                            />
                        )}
                        {filmGrain && (
                            <div
                                style={{
                                    position: 'absolute', inset: 0,
                                    borderRadius: imgRadius,
                                    background: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.15\'/%3E%3C/svg%3E")',
                                    opacity: 0.35,
                                    pointerEvents: 'none',
                                    mixBlendMode: 'overlay',
                                }}
                            />
                        )}
                    </div>
                </div>

                {/* Preset name badge */}
                <div className="pf-badge">{activePreset}</div>

                {/* Download buttons */}
                <div className="pf-dl-row">
                    <button className="pf-btn-dl primary" onClick={downloadFiltered}>
                        ⬇ Download with Filters
                    </button>
                    <button className="pf-btn-dl secondary" onClick={onDownload}>
                        ⬇ Original
                    </button>
                </div>

                {/* Reset */}
                <button
                    className="pf-reset"
                    onClick={() => {
                        setFilters(defaultFilters)
                        setBg('transparent')
                        setActivePreset('Original')
                        setActiveBg('None')
                        setVignette(0)
                        setSharpen(false)
                        setFilmGrain(false)
                        setCornerStyle('none')
                        setBorder({ width: 0, color: '#ffffff' })
                    }}
                >
                    ↺ Reset All
                </button>
            </div>

            {/* ── RIGHT: panel ── */}
            <div className="pf-panel">

                {/* Tabs */}
                <div className="pf-tabs">
                    {TABS.map(t => (
                        <button
                            key={t.id}
                            className={`pf-tab ${activeTab === t.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(t.id)}
                        >
                            <span>{t.icon}</span>
                            <span>{t.label}</span>
                        </button>
                    ))}
                </div>

                <div className="pf-tab-body">

                    {/* ═══ PRESETS tab ═══ */}
                    {activeTab === 'presets' && (
                        <div>
                            {/* Category pills */}
                            <div className="pf-cat-row">
                                {PRESET_CATEGORIES.map(c => (
                                    <button
                                        key={c}
                                        className={`pf-cat-pill ${presetCat === c ? 'active' : ''}`}
                                        onClick={() => setPresetCat(c)}
                                    >{c}</button>
                                ))}
                            </div>
                            <div className="pf-preset-grid">
                                {filteredPresets.map(p => (
                                    <button
                                        key={p.name}
                                        className={`pf-preset-card ${activePreset === p.name ? 'active' : ''}`}
                                        onClick={() => applyPreset(p)}
                                    >
                                        {/* Mini preview strip */}
                                        <div
                                            className="pf-preset-thumb"
                                            style={{
                                                backgroundImage: `url(${image})`,
                                                filter: [
                                                    `brightness(${p.filters.brightness}%)`,
                                                    `contrast(${p.filters.contrast}%)`,
                                                    `saturate(${p.filters.saturation}%)`,
                                                    `hue-rotate(${p.filters.hue}deg)`,
                                                    `sepia(${p.filters.sepia}%)`,
                                                    `grayscale(${p.filters.grayscale}%)`,
                                                    `invert(${p.filters.invert}%)`,
                                                ].join(' '),
                                            }}
                                        />
                                        <span className="pf-preset-emoji">{p.icon}</span>
                                        <span className="pf-preset-name">{p.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* ═══ ADJUST tab ═══ */}
                    {activeTab === 'adjust' && (
                        <div className="pf-sliders">
                            <Slider label="Brightness" emoji="☀️" value={filters.brightness} min={0} max={200} onChange={v => setFilter('brightness', v)} />
                            <Slider label="Contrast" emoji="◑" value={filters.contrast} min={0} max={200} onChange={v => setFilter('contrast', v)} />
                            <Slider label="Saturation" emoji="🎨" value={filters.saturation} min={0} max={300} onChange={v => setFilter('saturation', v)} />
                            <Slider label="Hue Rotate" emoji="🌈" value={filters.hue} min={0} max={360} unit="°" onChange={v => setFilter('hue', v)} />
                            <Slider label="Blur" emoji="💧" value={filters.blur} min={0} max={20} unit="px" step={0.5} onChange={v => setFilter('blur', v)} />
                            <Slider label="Sepia" emoji="📷" value={filters.sepia} min={0} max={100} onChange={v => setFilter('sepia', v)} />
                            <Slider label="Grayscale" emoji="⚫" value={filters.grayscale} min={0} max={100} onChange={v => setFilter('grayscale', v)} />
                            <Slider label="Invert" emoji="🔄" value={filters.invert} min={0} max={100} onChange={v => setFilter('invert', v)} />
                            <Slider label="Opacity" emoji="👁️" value={filters.opacity} min={10} max={100} onChange={v => setFilter('opacity', v)} />
                        </div>
                    )}

                    {/* ═══ BACKGROUND tab ═══ */}
                    {activeTab === 'bg' && (
                        <div>
                            <p className="pf-sub-label">Background Style</p>
                            <div className="pf-bg-grid">
                                {BG_PRESETS.map(b => (
                                    <button
                                        key={b.name}
                                        className={`pf-bg-swatch ${activeBg === b.name ? 'active' : ''}`}
                                        onClick={() => applyBg(b)}
                                        title={b.name}
                                        style={{ background: b.preview }}
                                    >
                                        <span className="pf-bg-label">{b.name}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="pf-divider" />
                            <p className="pf-sub-label">Custom Solid Color</p>
                            <div className="pf-custom-bg">
                                <input
                                    type="color" value={customBg}
                                    onChange={e => { setCustomBg(e.target.value); setBg(e.target.value); setActiveBg('Custom') }}
                                    className="pf-colorpick"
                                />
                                <span className="pf-hex">{customBg}</span>
                                <button
                                    className="pf-apply-color"
                                    onClick={() => { setBg(customBg); setActiveBg('Custom') }}
                                >Apply</button>
                            </div>

                            <div className="pf-divider" />
                            <p className="pf-sub-label">Corner Style</p>
                            <div className="pf-corner-row">
                                {[['none', '□ None'], ['sm', '⬜ Small'], ['md', '◻ Medium'], ['lg', '▭ Large'], ['circle', '⭕ Circle']].map(([v, l]) => (
                                    <button
                                        key={v}
                                        className={`pf-corner-btn ${cornerStyle === v ? 'active' : ''}`}
                                        onClick={() => setCornerStyle(v)}
                                    >{l}</button>
                                ))}
                            </div>

                            <div className="pf-divider" />
                            <p className="pf-sub-label">Border</p>
                            <div className="pf-border-row">
                                <Slider label="Width" emoji="📐" value={border.width} min={0} max={30} unit="px" onChange={v => setBorder(p => ({ ...p, width: v }))} />
                                <div className="pf-custom-bg" style={{ marginTop: 8 }}>
                                    <input
                                        type="color" value={border.color}
                                        onChange={e => setBorder(p => ({ ...p, color: e.target.value }))}
                                        className="pf-colorpick"
                                    />
                                    <span className="pf-hex">Border color: {border.color}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ═══ EFFECTS tab ═══ */}
                    {activeTab === 'effects' && (
                        <div className="pf-effects">
                            {/* Vignette */}
                            <Slider label="Vignette" emoji="🔲" value={vignette} min={0} max={90} onChange={setVignette} />

                            <div className="pf-divider" />
                            <p className="pf-sub-label">Overlay Effects</p>

                            <div className="pf-toggle-row">
                                <div className="pf-toggle-info">
                                    <span className="pf-toggle-icon">🔍</span>
                                    <div>
                                        <div className="pf-toggle-title">Sharpen</div>
                                        <div className="pf-toggle-desc">Enhances edge detail and clarity</div>
                                    </div>
                                </div>
                                <button
                                    className={`pf-toggle ${sharpen ? 'on' : ''}`}
                                    onClick={() => setSharpen(p => !p)}
                                >
                                    <span className="pf-toggle-knob" />
                                </button>
                            </div>

                            <div className="pf-toggle-row">
                                <div className="pf-toggle-info">
                                    <span className="pf-toggle-icon">📽️</span>
                                    <div>
                                        <div className="pf-toggle-title">Film Grain</div>
                                        <div className="pf-toggle-desc">Adds analog film texture</div>
                                    </div>
                                </div>
                                <button
                                    className={`pf-toggle ${filmGrain ? 'on' : ''}`}
                                    onClick={() => setFilmGrain(p => !p)}
                                >
                                    <span className="pf-toggle-knob" />
                                </button>
                            </div>

                            <div className="pf-divider" />
                            <p className="pf-sub-label">Quick Looks</p>
                            <div className="pf-quick-grid">
                                {[
                                    { label: '+Brightness', fn: () => setFilter('brightness', Math.min(200, filters.brightness + 10)) },
                                    { label: '-Brightness', fn: () => setFilter('brightness', Math.max(0, filters.brightness - 10)) },
                                    { label: '+Contrast', fn: () => setFilter('contrast', Math.min(200, filters.contrast + 10)) },
                                    { label: '-Contrast', fn: () => setFilter('contrast', Math.max(0, filters.contrast - 10)) },
                                    { label: '+Saturation', fn: () => setFilter('saturation', Math.min(300, filters.saturation + 20)) },
                                    { label: '-Saturation', fn: () => setFilter('saturation', Math.max(0, filters.saturation - 20)) },
                                    { label: 'Rotate Hue', fn: () => setFilter('hue', (filters.hue + 45) % 360) },
                                    { label: 'More Blur', fn: () => setFilter('blur', Math.min(20, filters.blur + 1)) },
                                ].map(a => (
                                    <button key={a.label} className="pf-quick-btn" onClick={a.fn}>{a.label}</button>
                                ))}
                            </div>
                        </div>
                    )}

                </div>{/* end tab-body */}
            </div>{/* end panel */}
        </div>
    )
}

export default ImageFilters
