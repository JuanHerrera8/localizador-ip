# Localizador de IPs

Una aplicación web simple para rastrear cualquier dirección IP y ver su ubicación en un mapa. Busca una IP, obtén información sobre su ubicación geográfica, proveedor de internet y visualízala en un mapa interactivo.

## ¿Qué hace?

Básicamente, ingresas una dirección IP (como 8.8.8.8) y la aplicación te muestra:

- Dónde está ubicada geográficamente
- Ciudad, región y país
- Proveedor de internet (ISP)
- Un mapa con un marcador en esa ubicación

Si no escribes ninguna IP, detecta y muestra la información de tu propia dirección IP.

## Tecnologías

- **Next.js 16** - El framework principal
- **React 19** - Para los componentes
- **TypeScript** - Porque escribir código con tipos es más seguro
- **Tailwind CSS** - Para los estilos
- **Leaflet** - Los mapas interactivos
- **ip.guide API** - De donde sacamos la información de las IPs

## Cómo empezar

Primero clona el repositorio e instala las dependencias. Este proyecto usa `pnpm`, pero puedes usar npm o yarn si prefieres:

```bash
pnpm install
```

Luego arranca el servidor de desarrollo:

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador y ya está.

## Estructura del proyecto

```
src/
├── app/
│   ├── actions.ts      # Server action que consulta la API
│   ├── page.tsx        # Página principal
│   └── layout.tsx      # Layout base
├── components/
│   ├── IpTracker.tsx   # Componente del buscador
│   └── MapLocation.tsx # Componente del mapa
├── lib/
│   └── leafletIcon.tsx # Configuración de los iconos del mapa
└── types/
    └── index.ts        # Tipos de TypeScript
```

## Cómo funciona

1. El usuario ingresa una IP en el campo de búsqueda
2. Se llama a la API de ip.guide a través de una Server Action
3. La API devuelve datos de geolocalización
4. Se muestra la información y se actualiza el mapa con las coordenadas

Nada complicado, todo bastante directo.

## Build para producción

```bash
pnpm build
pnpm start
```

## Licencia

Este es un proyecto personal, úsalo como quieras.
