'use client'

export async function fixLeafletIcons() {
    if (typeof window === 'undefined') return

    const L = await import('leaflet')

    const proto = (L.Icon.Default.prototype as unknown as {
        _getIconUrl?: () => string
    })

    delete proto._getIconUrl

    L.Icon.Default.mergeOptions({
        iconRetinaUrl: '/leaflet/marker-icon-2x.png',
        iconUrl: '/leaflet/marker-icon.png',
        shadowUrl: '/leaflet/marker-shadow.png',
    })
}
