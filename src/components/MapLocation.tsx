'use client'

import dynamic from 'next/dynamic'
import { useEffect } from 'react'
import { MapMarkerProps } from '@/types'

const MapContainer = dynamic(
    () => import('react-leaflet').then(m => m.MapContainer),
    { ssr: false }
)

const TileLayer = dynamic(
    () => import('react-leaflet').then(m => m.TileLayer),
    { ssr: false }
)

const Marker = dynamic(
    () => import('react-leaflet').then(m => m.Marker),
    { ssr: false }
)

const Popup = dynamic(
    () => import('react-leaflet').then(m => m.Popup),
    { ssr: false }
)

function MapLocation({ position }: MapMarkerProps) {
    useEffect(() => {
        import('@/lib/leafletIcon').then(({ fixLeafletIcons }) => {
            fixLeafletIcons();
        });
    }, [])

    return (
        <MapContainer
            center={position}
            zoom={13}
            scrollWheelZoom={true}
            style={{ height: '400px', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
            />
            <Marker position={position}>
                <Popup>Ubicación</Popup>
            </Marker>
        </MapContainer>
    )
}

export default MapLocation
