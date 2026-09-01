export const CEP_ORIGEM = '01000-000';

export function calcularFrete(
  cepDestino: string,
  pesoTotal: number,
  valorSubtotal: number,
): { valor: number; prazo: number; tipo: 'local' | 'sedex' } {
  const cep = cepDestino.replace(/\D/g, '');
  if (cep.length !== 8) {
    return { valor: 0, prazo: 0, tipo: 'sedex' };
  }

  const prefixoOrigem = CEP_ORIGEM.replace(/\D/g, '').slice(0, 5);
  const isLocal = cep.slice(0, 5) === prefixoOrigem;

  if (isLocal) {
    const valor = valorSubtotal >= 150 ? 0 : 6;
    return { valor, prazo: 1, tipo: 'local' };
  }

  const faixa = cep.slice(0, 2);
  let base = 35;
  if (['01', '02', '03'].includes(faixa)) base = 25;
  else if (['09', '13', '14', '15'].includes(faixa)) base = 30;
  else if (['20', '21', '22', '23', '24', '25', '26', '27', '28'].includes(faixa)) base = 40;
  else if (['30', '31', '32', '33', '34', '35', '36', '37', '38'].includes(faixa)) base = 45;
  else if (['51', '52', '53', '54', '55', '56', '57', '58', '59'].includes(faixa)) base = 50;
  else if (['40', '41', '42', '43', '44', '45', '46', '47', '48', '49'].includes(faixa)) base = 55;
  else if (['60', '61', '62', '63', '64', '65', '66', '67', '68', '69'].includes(faixa)) base = 60;
  else if (['90', '91', '92', '93', '94', '95', '96', '97', '98', '99'].includes(faixa)) base = 70;

  const valorPeso = Math.max(pesoTotal, 0.5) * 3;
  const valor = base + valorPeso;
  const prazo = 3 + Math.ceil(valorPeso / 5);

  return { valor: Math.round(valor * 100) / 100, prazo, tipo: 'sedex' };
}
