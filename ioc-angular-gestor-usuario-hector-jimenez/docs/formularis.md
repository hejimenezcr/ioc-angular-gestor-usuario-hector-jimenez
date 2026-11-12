# Formularis i Historial (FormulariUsuariComponent)

- **Validació Síncrona**: Longitud mínima i paraules prohibides (`senseParaula`).
- **Validació Asíncrona**: `emailDisponible()` consulta `GET /emailsExistents` amb debounce.
- **Historial**: Desat a `localStorage` amb gestió de duplicats i `try/catch`.