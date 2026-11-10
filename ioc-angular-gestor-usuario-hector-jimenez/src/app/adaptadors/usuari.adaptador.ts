import { Usuari, UsuariApiResponse } from '../models/usuari.model';

const ROLES_NORMALITZATS: Record<string, any> = {
  admin: 'Administrador',
  developer: 'Desenvolupador',
  designer: 'Dissenyador',
  manager: 'Gestor',
  analyst: 'Analista'
};

function normalitzaRol(rol: string | undefined): any {
  const net = (rol ?? '').trim().toLowerCase();
  return ROLES_NORMALITZATS[net] || (rol?.trim() ?? 'Desenvolupador');
}

function numeroSegur(valor: unknown, perDefecte = 50): number {
  const n = Number(valor);
  return Number.isFinite(n) ? n : perDefecte;
}

export function adaptarUsuariApi(api: UsuariApiResponse): Usuari {
  return {
    id: String(api.id || Date.now()),
    nom: (api.nom || api.name || 'Sense Nom').trim(),     // Normalització 1: trim() i fallback
    email: (api.email || '').trim().toLowerCase(),         // Normalització 2: minúscules
    rol: normalitzaRol(api.rol),                           // Normalització 3: traducció de rols
    dataAlta: api.dataAlta || new Date().toISOString().split('T')[0], // Normalització 4: data per defecte
    puntuacio: numeroSegur(api.puntuacio, 50),
    destacat: api.destacat === true,
    actiu: api.actiu !== false,
    descripcio: (api.descripcio || 'Sense biografia disponible.').trim()
  };
}

export function adaptarUsuarisApi(llista: UsuariApiResponse[]): Usuari[] {
  return llista.map(adaptarUsuariApi);
}