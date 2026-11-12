# Servei HTTP (UsuariService)

- **GET /usuaris**: Carrega usuaris amb suport de `switchMap` per cerques reactives.
- **POST /usuaris**: Crea un nou usuari i refresca la llista.
- **Signals**: Exposa l'estat (`estat`) amb 4 fases (`inicial`, `carregant`, `exit`, `error`).