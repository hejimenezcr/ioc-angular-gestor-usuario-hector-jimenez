# Models i Adaptadors (EAC3)

## Interfícies
- `UsuariApiResponse`: Resposta crua de l'API REST.
- `Usuari`: Model intern normalitzat.

## Taula de Mapatge
| Camp API | Camp Intern | Transformació |
|---|---|---|
| `id` | `id` | String segur |
| `nom` / `name` | `nom` | `trim()` i fallback |
| `email` | `email` | `trim()` i minúscules |
| `rol` | `rol` | Normalització a català |
| `dataAlta` | `dataAlta` | Data ISO per defecte |
| `puntuacio` | `puntuacio` | Conversió a número segur |