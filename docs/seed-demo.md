# Datos de demostración

Vehículos y Solicitudes de ejemplo para enseñar la web al cliente y para
desarrollar con contenido. Los modelos son reales; precios, kilómetros,
descripciones y personas son inventados.

```bash
pnpm seed:demo         # crea los datos o los devuelve a su estado original
pnpm seed:demo:clean   # borra solo esos datos
```

El clúster local tiene que estar arrancado (ver [dev-database.md](dev-database.md)).

## Qué crea

- 12 Vehículos publicados: 8 disponibles (4 Destacados), 2 reservados y 2 vendidos.
- 5 Solicitudes de distintos tipos y estados.
- El vehículo principal de la portada, solo si `Configuracion` no tiene uno.

## Qué no toca

Lo sembrado se reconoce por su `slug` (`demo-…`), su email (`…demo@example.com`)
y el nombre del fichero de la foto. El resto del panel no se modifica ni se borra,
tampoco una foto de demostración que uses en un Vehículo propio.

Si editas un Vehículo de demostración, el siguiente `pnpm seed:demo` deshace el
cambio. Las fotos ya subidas se conservan: para cambiarlas en `seed/fotos/`, limpia
antes y vuelve a sembrar.

## Producción

Con `NODE_ENV=production` ambos comandos se niegan a ejecutarse salvo que se
defina `ALLOW_DEMO_SEED=true`. Solo debe hacerse en el servidor de la demo.

## Fotos

Están en `seed/fotos/`, con su origen y licencia (CC0) en `seed/fotos/CREDITOS.md`.
