// Antes do build: baixa do IBGE todos os municípios e distritos do Brasil (API pública, sem chave).
// Se o IBGE não responder, o site usa as cidades brasileiras do GeoNames, que já estão em data/mundo.tsv.gz.
import { writeFile, mkdir } from 'node:fs/promises';

const URL = 'https://servicodados.ibge.gov.br/api/v1/localidades/distritos?view=nivelado';
try {
  const r = await fetch(URL, { signal: AbortSignal.timeout(45000) });
  if (!r.ok) throw new Error(`IBGE respondeu ${r.status}`);
  const l = await r.json();
  const linhas = new Set();
  for (const d of l) {
    const [nome, mun, uf] = [d['distrito-nome'], d['municipio-nome'], d['UF-sigla']];
    if (!nome || !mun || !uf) continue;
    linhas.add(`${mun}\t\t${uf}`);
    if (nome !== mun) linhas.add(`${nome}\t${mun}\t${uf}`);
  }
  if (linhas.size < 9000) throw new Error(`lista curta demais: ${linhas.size}`);
  await mkdir('data', { recursive: true });
  await writeFile('data/brasil.tsv', [...linhas].join('\n'));
  console.log(`Cidades: ${linhas.size} municípios e distritos do IBGE.`);
} catch (e) {
  console.warn('Cidades: sem a lista do IBGE,', e.message);
}
