# Car Detailing

App web y móvil para servicios de detailing de vehículos. Desarrollada con **React Native (Expo)**, **Expo Router** y **NativeWind** (Tailwind CSS).

## Stack

- **React Native** con **Expo** (SDK 54)
- **Expo Router** – navegación basada en archivos
- **NativeWind** – estilos con Tailwind CSS
- Soporte **web** y **móvil** (iOS/Android) desde el mismo código

## Cómo arrancar

```bash
cd car-detailing
npm install
npm run start
```

Luego:

- **Web:** en el terminal pulsa `w` o abre la URL que muestra Expo.
- **iOS:** `npm run ios` (con simulador o dispositivo).
- **Android:** `npm run android` (con emulador o dispositivo).

## Estructura

- `app/` – rutas con Expo Router
  - `(tabs)/` – pestañas (Inicio, Servicios)
  - `_layout.tsx` – layout raíz
  - `modal.tsx` – pantalla modal “Más información”
- `components/` – componentes reutilizables
- `constants/` – colores y configuración
- `global.css` – directivas de Tailwind para NativeWind

## Próximos pasos

- Catálogo de servicios y precios
- Reservas y citas
- Perfil de usuario y autenticación
