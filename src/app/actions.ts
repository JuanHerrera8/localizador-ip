'use server'

import { IpData } from "@/types";

export async function getIpInfo(ipAddress?: string): Promise<IpData | { error: string }> {
    // Si ipAddress está vacío, ip.guide devuelve nuestra propia IP automáticamente.
    const url = ipAddress
        ? `https://ip.guide/${ipAddress}`
        : 'https://ip.guide/';

    try {
        const response = await fetch(url, {
            cache: 'no-store' // Importante: No guardar caché para tener datos frescos
        });

        if (!response.ok) {
            throw new Error('No se pudo encontrar la IP');
        }

        const data: IpData = await response.json();
        return data;

    } catch (error) {
        console.error("Error fetching IP:", error);
        return { error: "Ocurrió un error al buscar la IP. Verifica el formato." };
    }
}