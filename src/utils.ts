// Små hjelpefunksjoner som brukes flere steder.

export function formaterPris(kroner: number): string {
  return kroner.toLocaleString('nb-NO') + ' kr'
}
