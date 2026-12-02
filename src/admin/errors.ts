const messages: Record<string, string> = {
  'auth/unauthorized-domain': 'Este endereço não tem permissão para entrar.',
  'auth/operation-not-allowed': 'O login com Google não está disponível.',
  'auth/configuration-not-found': 'O login com Google não está disponível.',
  'auth/invalid-api-key': 'Não foi possível conectar.',
  'auth/api-key-not-valid.-please-pass-a-valid-api-key.': 'Não foi possível conectar.',
  'auth/network-request-failed': 'Sem conexão. Verifique a internet e tente de novo.',
  'auth/internal-error': 'Não foi possível entrar. Tente de novo.',
  'permission-denied': 'Esta conta não tem acesso às avaliações.',
  unavailable: 'Sem conexão. Verifique a internet e tente de novo.',
};

export function describeError(error: unknown, fallback: string): string {
  const code = (error as { code?: string } | null)?.code;
  console.error('[admin]', error);
  if (!code) return fallback;
  return `${messages[code] ?? fallback} (${code})`;
}
