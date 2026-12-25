# Mahjong Imperial · Tablet Offline Edition

Juego de **Mahjong Solitario (Shanghai 3D) 100% Offline y Responsive** desarrollado con **TypeScript + SVG vectorial artesanal + PWA + Capacitor Android**. Funciona sin conexión a internet (Modo Avión) en tablets Android, navegadores móviles y escritorio.

## Características del Juego

- **5 tableros de 144 fichas**: *Tortuga Clásica*, *Gran Pirámide*, *Fortaleza Imperial*, *Puente de Jade* y *Dragón Imperial*.
- **Generación con solución garantizada** mediante algoritmo de desmontaje inverso.
- **Ayudas táctiles**: Pistas inteligentes, Deshacer ilimitado, Mezclar fichas restantes (conservando resolubilidad), resaltado opcional de fichas libres y cronómetro con récords locales por tablero.
- **Gráficos 100% SVG propios**: Las 42 caras tradicionales (Círculos, Bambúes con el ave imperial en el 1, Caracteres, Vientos, Dragones, Flores y Estaciones) se renderizan vectorialmente a máxima nitidez en cualquier pantalla de tablet.
- **Audio Procedural Web Audio API**: Sonido realista de fichas de marfil y acordes orientales sintetizados en tiempo real sin archivos externos.
- **Persistencia Offline (`localStorage`)**: Guardado automático de la partida en curso, récords y 4 temas de mesa (*Jade Imperial*, *Madera de Cerezo*, *Noche Zen*, *Seda y Bambú*).

## Comandos Principales

```bash
# Servidor de desarrollo local
npm.cmd run dev

# Ejecutar tests unitarios (Vitest)
npm.cmd test

# Compilar producción (PWA lista en dist/)
npm.cmd run build

# Servidor HTTPS en red Wi-Fi local con asistente de certificado para tablet
npm.cmd run preview:lan

# Compilar y sincronizar con el proyecto nativo Capacitor Android
npm.cmd run cap:sync
```
