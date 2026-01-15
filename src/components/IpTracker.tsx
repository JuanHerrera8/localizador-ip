'use client'

import { useState } from 'react';
import { getIpInfo } from '@/app/actions'; // Importamos la lógica que creamos
import { IpData, MapMarkerProps } from '@/types';
import { Search, MapPin, Globe, Network } from 'lucide-react'; // Iconos
import MapLocation from '@/components/MapLocation';
export default function IpTracker() {
    const [inputIp, setInputIp] = useState('');
    const [data, setData] = useState<IpData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [Marker, setMarker] = useState<MapMarkerProps | null>(null);

    const handleSearch = async () => {
        setLoading(true);
        setError('');

        // Llamamos a la Server Action
        const result = await getIpInfo(inputIp);

        if ('error' in result) {
            setError(result.error);
            setData(null);
        } else {
            setData(result);
            setMarker({ position: [result.location.latitude, result.location.longitude] });
        }

        setLoading(false);
    };

    return (
        <div className="w-full max-w-md mx-auto p-6 space-y-6">
            {/* Buscador */}
            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Ej: 8.8.8.8"
                    value={inputIp}
                    onChange={(e) => setInputIp(e.target.value)}
                    className="flex-1 p-2 border rounded text-white"
                />
                <button
                    onClick={handleSearch}
                    disabled={loading}
                    className="bg-blue-600 text-white p-2 rounded disabled:opacity-50"
                >
                    {loading ? '...' : <Search size={20} />}
                </button>
            </div>

            {/* Mensaje de Error */}
            {error && <div className="text-red-500 text-sm">{error}</div>}

            {/* Resultados */}
            {data && (
                <><div className="border p-4 rounded-lg bg-gray-50 text-black space-y-4">

                    {/* Fila 1: IP y Organización */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2">
                            <Globe className="text-blue-500 shrink-0" />
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-semibold">IP Address</p>
                                <p className="font-bold text-sm sm:text-base">{data.ip}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <Network className="text-purple-500 shrink-0" />
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-semibold">ISP / Org</p>
                                <p className="font-bold text-sm leading-tight">
                                    {data.network?.autonomous_system?.organization || 'N/A'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <hr className="border-gray-200" />

                    {/* Fila 2: Ubicación y Zona Horaria */}
                    <div className="flex items-start gap-2">
                        <MapPin className="text-green-500 shrink-0 mt-1" />
                        <div className="w-full">
                            <p className="text-xs text-gray-500 uppercase font-semibold">Location</p>
                            <p className="font-bold">
                                {data.location?.city}, {data.location?.country}
                            </p>

                            {/* Agregamos link a Google Maps usando lat/long del JSON */}
                            {data.location?.latitude && (
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${data.location.latitude},${data.location.longitude}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs text-blue-600 hover:underline mt-1 block"
                                >
                                    Ver en Google Maps ({data.location.latitude}, {data.location.longitude})
                                </a>
                            )}

                            {/* Agregamos la zona horaria */}
                            <p className="text-xs text-gray-400 mt-1">
                                Zona: {data.location?.timezone}
                            </p>
                        </div>
                    </div>

                </div>
                    <MapLocation position={Marker?.position || [0, 0]} /></>
            )}
        </div>
    );
}