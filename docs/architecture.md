# Arquitectura de TaskForge

## Filosofía

TaskForge sigue una arquitectura **Offline First**.

La aplicación debe funcionar completamente sin conexión a Internet.

La sincronización con servicios externos (Google Calendar, Outlook, etc.) será opcional y ocurrirá en segundo plano.

## Arquitectura

UI

↓

Services

↓

Repositories

↓

SQLite

## Tecnologías

- React Native
- Expo
- TypeScript
- React Navigation
- SQLite
- React Native Paper

## Principios

- Clean Architecture (adaptada al tamaño del proyecto)
- Repository Pattern
- Componentes reutilizables
- Offline First
- Feature First (objetivo futuro)