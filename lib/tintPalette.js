// Tinted widgets (macOS Tahoe "tinted" look): every widget's content is
// drawn in one colour on a dark tile. The palette is the glyph colours of
// the Tahoe icon themes (github.com/r3nhick/tahoe-icons), so widgets and
// icons match. Pure data: imported by the shell AND by prefs.js.

// The Tahoe icon tile (tools/tahoe_lib.py): dark grey lit from above,
// #3c3c40 at the top to #1c1c1f at the bottom, with a faint lighter rim.
export const TILE = ['#3c3c40', '#1c1c1f'];
// Tahoe Black uses near-black tiles (#1f1f22).
const BLACK_TILE = ['#2a2a2d', '#151517'];

export const TINTS = [
    {id: 'white',     label: 'White',     color: '#ffffff', icons: 'Tahoe-White'},
    {id: 'black',     label: 'Black',     color: '#9e9ea1', icons: 'Tahoe-Black', tile: BLACK_TILE},
    {id: 'bluegray',  label: 'Blue Gray', color: '#6f8396', icons: 'Tahoe-BlueGray'},
    {id: 'blue',      label: 'Blue',      color: '#3584e4', icons: 'Tahoe-Blue'},
    {id: 'turquoise', label: 'Turquoise', color: '#2190a4', icons: 'Tahoe-Turquoise'},
    {id: 'green',     label: 'Green',     color: '#3a944a', icons: 'Tahoe-Green'},
    {id: 'yellow',    label: 'Yellow',    color: '#c88800', icons: 'Tahoe-Yellow'},
    {id: 'orange',    label: 'Orange',    color: '#ed5b00', icons: 'Tahoe-Orange'},
    {id: 'red',       label: 'Red',       color: '#e62d42', icons: 'Tahoe-Red'},
    {id: 'pink',      label: 'Pink',      color: '#d56199', icons: 'Tahoe-Pink'},
    {id: 'purple',    label: 'Purple',    color: '#9141ac', icons: 'Tahoe-Purple'},
];

export function tintById(id) {
    return TINTS.find(t => t.id === id) ?? null;
}

// GNOME's named accent colours (org.gnome.desktop.interface accent-color).
export const ACCENT_HEX = {
    blue: '#3584e4',
    teal: '#2190a4',
    green: '#3a944a',
    yellow: '#c88800',
    orange: '#ed5b00',
    red: '#e62d42',
    pink: '#d56199',
    purple: '#9141ac',
    slate: '#6f8396',
};

/**
 * The palette tint picked in the swatches, or null when widgets keep their
 * own colours. 'widget-tint': '' = off, 'custom' = 'widget-tint-custom',
 * otherwise a palette id. ('Use accent color' is resolved by the caller:
 * the shell and prefs each know how to read the accent.)
 */
export function resolveTint(settings) {
    const id = settings?.get_string('widget-tint') ?? '';
    if (!id || id === 'none')
        return null;
    if (id === 'custom') {
        const color = settings.get_string('widget-tint-custom');
        return color ? {id: 'custom', label: 'Custom', color} : null;
    }
    return tintById(id);
}

/** '#rrggbb' mix of a and b (t = share of b). */
export function mixHex(a, b, t) {
    const p = h => {
        h = h.replace('#', '');
        if (h.length === 3)
            h = h.split('').map(c => c + c).join('');
        return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
    };
    const [x, y] = [p(a), p(b)];
    return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
}
