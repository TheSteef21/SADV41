# Cola de descargas · Threadster

Página estática ligera para procesar descargas de Threads una por una usando `https://threadster.app/`, sin backend ni dependencias externas.

## Archivos

- `index.html`: interfaz web con barra de progreso persistente, copia al portapapeles en un toque y carga de nuevos lotes.
- `enlaces.txt`: lista plana con los 23 enlaces iniciales (uno por línea), útil para respaldos o descargas en terminal.
- `README.md`: documentación de uso y mantenimiento.

## Cómo usarla

1. Abre la página publicada en GitHub Pages o directamente `index.html` en tu navegador.
2. Pulsa **1. Copiar y abrir Threadster** para copiar el enlace actual y abrir `threadster.app` en otra pestaña.
3. Pega el enlace en Threadster, descarga el archivo y vuelve a la cola para pulsar **2. Marcar descargado y seguir**.

Si tu navegador móvil bloquea la pestaña emergente, usa **Solo copiar** y luego **Abrir Threadster**.

## Cómo cargar otros enlaces

- **Uso rápido (solo en tu dispositivo):** despliega **Cargar otro lote de enlaces**, pega las URLs (una por línea) y elige **Reemplazar lista** o **Añadir sin duplicar**.
- **Cambio permanente en GitHub:** actualiza `DEFAULT_URLS` en `index.html` y `enlaces.txt`, luego ejecuta desde Termux:

    cd ~/sadv41
    git add THREADSTER
    git commit -m "Actualiza lote en cola Threadster"
    git push origin main

## Privacidad y limitaciones técnicas

- El progreso se guarda únicamente en `localStorage` del navegador; no se envía telemetría ni hay servidores intermedios.
- La página no consulta `threadster.app` en segundo plano porque los navegadores bloquean peticiones externas por CORS y los servicios de descarga aplican filtros anti-bot.
