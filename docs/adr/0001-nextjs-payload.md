# 1. Next.js + Payload CMS en lugar de un backend/API separado

Fecha: 2026-12-23

## Estado

Aceptada

## Contexto

PLATINUMDIDACCARS necesita una web de compraventa de vehículos cuyo criterio
de aceptación principal es que la empresa pueda dar de alta y editar un
Vehículo completo (25+ campos, varias fotos, foto principal, estados) sin
ayuda del programador. También necesita un módulo privado para gestionar
Solicitudes con datos personales (RGPD), roles de usuario y exportación.

Se valoró usar FastAPI (o Django REST) como API separada con un frontend
aparte. FastAPI no incluye panel de administración: habría que construir desde
cero formularios, carga y reordenación de imágenes, selección de foto
principal, roles y exportación, además de mantener dos proyectos.

## Decisión

Usar **Next.js + Payload CMS** en un único proyecto TypeScript. Las entidades
del dominio (Vehículo, Solicitud) se declaran como colecciones de Payload, que
aporta la base de datos (Postgres), la autenticación, los roles, la carga de
imágenes con tamaños automáticos y la API, además de la web pública en Next.js.

## Consecuencias

- La admin panel existe desde el primer día; el esfuerzo se concentra en el
  modelo de dominio y la web pública, no en construir un CMS.
- Un solo despliegue y una sola base de código; código y datos propiedad del
  cliente (Payload es MIT), lo que satisface el requisito de propiedad y
  migración del briefing.
- Se descarta FastAPI: aportaba flexibilidad de API que este proyecto no
  necesita a cambio de semanas de trabajo en una panel propia.
- Payload rinde mejor en un servidor siempre activo (VPS), lo que condiciona la
  decisión de hosting.
