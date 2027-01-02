// Administrador Gaditas — verificação local com PBKDF2-SHA256 (310 mil iterações).
// A senha nunca fica no código: só salt + hash. Os dados continuam protegidos
// pelas regras do Firebase; esta sessão libera a interface administrativa.
const ADMIN_EMAIL = 'davileonardo303@gmail.com';
const ADMIN_SALT_B64 = 'W+Oyt+dqMbD0FMuNq1i78g==';
const ADMIN_HASH_B64 = '29ml4b1nc0xlGzoccODO3XW8rl0XD9V7+l6wO5pl51U=';
const ADMIN_ITERATIONS = 310000;
const SESSION_KEY = 'gaditas_admin_session';

function b64ToBytes(b64) {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}
function bytesToB64(bytes) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)));
}
function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function verificarAdministrador(email, senha) {
  if (!email || email.trim().toLowerCase() !== ADMIN_EMAIL || !senha) return false;
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: b64ToBytes(ADMIN_SALT_B64), iterations: ADMIN_ITERATIONS },
    key, 256
  );
  return timingSafeEqual(bytesToB64(bits), ADMIN_HASH_B64);
}

export function iniciarSessaoAdministrador() {
  sessionStorage.setItem(SESSION_KEY, ADMIN_HASH_B64);
  localStorage.setItem('ct_professor', 'GERAL');
  localStorage.setItem('nome_professor', 'Davi Leonardo');
}

export function sessaoAdministradorAtiva() {
  try {
    return timingSafeEqual(sessionStorage.getItem(SESSION_KEY) || '', ADMIN_HASH_B64);
  } catch (e) {
    return false;
  }
}

export function encerrarSessaoAdministrador() {
  try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
  try { localStorage.removeItem('ct_professor'); localStorage.removeItem('nome_professor'); } catch (e) {}
}
