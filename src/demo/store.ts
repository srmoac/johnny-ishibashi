// Dados da versão de teste: tudo fictício, guardado só no aparelho de quem testa.
import { distancia, Lugar, rotulo } from '@/demo/lugar';
export type Lang = 'PT' | 'EN' | 'JP';
export type Txt = [pt: string, en: string, jp: string];
export const tx = (t: Txt, l: Lang) => t[l === 'PT' ? 0 : l === 'EN' ? 1 : 2];

export type Tipo = 'esporte' | 'show' | 'musical' | 'outro';
export type Horas = 'h4' | 'h6' | 'h8' | 'ns';
// novo = o cliente já aceitou a faixa (ou o valor ainda não aparece) e falta o sim do Johnny.
export type Status = 'novo' | 'falta' | 'recusado' | 'proposta' | 'reservado' | 'encerrado' | 'desistiu';
export type Verba = 'a' | 'b' | 'c' | 'ns';

export interface Pedido {
  id: string; criado: number; lang: Lang; exemplo?: boolean;
  tipo: Tipo; nome: string; empresa: string; fases: string[]; material: string[];
  ini: string; fim: string; dias: number; cidade: string; lugar?: Lugar; horas: Horas; flex: string;
  idiomas: string[]; formato: string[]; quem: string[];
  verba: Verba; decide: string;
  contato: string; email: string; whats: string; indicacao: string;
  status: Status; lido?: boolean; mexeu: number;
  faixa?: [number, number]; validade?: number; enviado?: number; msg?: string; perguntas?: string[]; respondeu?: boolean; resposta?: string; motivo?: string;
  estudo?: number; total?: number; sinal?: number; aceite?: number; final?: number;
}
export interface Trabalho { id: string; nome: string; tipo: Exclude<Tipo, 'outro'>; dias: number; idiomas: number; horas: Horas; viagem: boolean; simul?: boolean; valor: number; origem: 'antigo' | 'correcao' | 'final' }
export interface Aula { id: string; criado: number; idioma: string; para: string; nivel: string; quando: string; nome: string; indicacao: string; dia: string; hora: string; valor: number }
export interface Estado { v: 2; faixaNaHora: boolean; sinal: number; validade: number; pedidos: Pedido[]; trabalhos: Trabalho[]; aulas: Aula[]; aceita: Record<Tipo, boolean>; estudo: number; conversa: number; viagem: number; conta: '' | 'johnny' | 'marcos'; aparelho: boolean }

/* ---------- opções do formulário ---------- */
export type Op = { k: string; l: Txt; s?: Txt };
export const TIPOS: (Op & { k: Tipo })[] = [
  { k: 'esporte', l: ['Esporte', 'Sports', 'スポーツ'], s: ['Jogo, delegação, coletiva', 'Match, delegation, press conference', '試合、選手団、記者会見'] },
  { k: 'show', l: ['Show ou concerto', 'Concert', 'コンサート'], s: ['Turnê, passagem de som, camarim', 'Tour, sound check, backstage', 'ツアー、サウンドチェック、楽屋'] },
  { k: 'musical', l: ['Musical', 'Musical theatre', 'ミュージカル'], s: ['Audição, ensaio, estreia', 'Audition, rehearsal, opening night', 'オーディション、稽古、初日'] },
  { k: 'outro', l: ['Outro evento', 'Other event', 'その他のイベント'], s: ['Palestra, feira, corporativo', 'Lecture, trade fair, corporate', '講演、展示会、企業イベント'] },
];
export const FASES: Record<Tipo, Op[]> = {
  esporte: [{ k: 'jogo', l: ['Jogo', 'Match', '試合'] }, { k: 'treino', l: ['Treino', 'Training', '練習'] }, { k: 'coletiva', l: ['Coletiva', 'Press conference', '記者会見'] }, { k: 'delegacao', l: ['Delegação', 'Delegation', '選手団'] }],
  show: [{ k: 'ensaio', l: ['Ensaio', 'Rehearsal', 'リハーサル'] }, { k: 'som', l: ['Passagem de som', 'Sound check', 'サウンドチェック'] }, { k: 'show', l: ['Show', 'Show', '本番'] }, { k: 'entrevista', l: ['Entrevista', 'Interview', 'インタビュー'] }],
  musical: [{ k: 'audicao', l: ['Audição', 'Audition', 'オーディション'] }, { k: 'ensaio', l: ['Ensaio', 'Rehearsal', '稽古'] }, { k: 'estreia', l: ['Estreia', 'Opening', '初日'] }, { k: 'temporada', l: ['Temporada', 'Run', '公演期間'] }],
  outro: [{ k: 'palestra', l: ['Palestra', 'Lecture', '講演'] }, { k: 'reuniao', l: ['Reunião', 'Meeting', '会議'] }, { k: 'feira', l: ['Feira', 'Trade fair', '展示会'] }, { k: 'cerimonia', l: ['Cerimônia', 'Ceremony', '式典'] }],
};
// Não saber também é resposta: entra no fim das listas e desmarca o resto.
export const NSEI: Op = { k: 'ns', l: ['Não sei', 'Not sure', '未定'] };
export const MATERIAL: Op[] = [{ k: 'roteiro', l: ['Roteiro', 'Script', '台本'] }, { k: 'letras', l: ['Letras', 'Lyrics', '歌詞'] }, { k: 'cronograma', l: ['Cronograma', 'Schedule', 'スケジュール'] }, { k: 'nada', l: ['Ainda nada', 'Nothing yet', 'まだない'] }];
export const HORAS: (Op & { k: Horas })[] = [{ k: 'h4', l: ['Até 4 h', 'Up to 4 h', '4時間まで'] }, { k: 'h6', l: ['De 4 a 6 h', '4 to 6 h', '4〜6時間'] }, { k: 'h8', l: ['De 6 a 8 h', '6 to 8 h', '6〜8時間'] }, { k: 'ns', l: ['Não sei', 'Not sure', '未定'] }];
export const FLEX: Op[] = [{ k: 'nao', l: ['Não', 'No', 'いいえ'] }, { k: 'alguns', l: ['Alguns dias', 'A few days', '数日なら'] }, { k: 'sim', l: ['Sim', 'Yes', 'はい'] }];
export const IDIOMAS: Op[] = [{ k: 'pt', l: ['Português', 'Portuguese', 'ポルトガル語'] }, { k: 'es', l: ['Espanhol', 'Spanish', 'スペイン語'] }, { k: 'en', l: ['Inglês', 'English', '英語'] }, { k: 'ja', l: ['Japonês', 'Japanese', '日本語'] }];
export const FORMATO: Op[] = [{ k: 'simul', l: ['Simultânea', 'Simultaneous', '同時通訳'] }, { k: 'consec', l: ['Consecutiva', 'Consecutive', '逐次通訳'] }, { k: 'ns', l: ['Não sei a diferença', 'Not sure of the difference', '違いがわからない'] }];
export const QUEM: Op[] = [{ k: 'direcao', l: ['Direção', 'Direction', '演出・監督'] }, { k: 'elenco', l: ['Elenco ou atletas', 'Cast or athletes', '出演者・選手'] }, { k: 'tecnica', l: ['Equipe técnica', 'Technical crew', '技術スタッフ'] }, { k: 'imprensa', l: ['Imprensa', 'Press', '報道陣'] }, NSEI];
export const VERBA: (Op & { k: Verba; max: number })[] = [
  { k: 'a', max: 5000, l: ['Até R$ 5.000', 'Up to R$ 5,000', '5,000レアルまで'] },
  { k: 'b', max: 15000, l: ['De R$ 5.000 a R$ 15.000', 'R$ 5,000 to R$ 15,000', '5,000〜15,000レアル'] },
  { k: 'c', max: Infinity, l: ['Acima de R$ 15.000', 'Over R$ 15,000', '15,000レアル以上'] },
  { k: 'ns', max: Infinity, l: ['Ainda não sei', 'Not sure yet', 'まだわからない'] },
];
export const DECIDE: Op[] = [{ k: 'semana', l: ['Esta semana', 'This week', '今週'] }, { k: 'mes', l: ['Este mês', 'This month', '今月'] }, { k: 'sem', l: ['Sem data', 'No date yet', '未定'] }];
export const PERGUNTAS: Op[] = [
  { k: 'datas', l: ['Datas certas', 'Exact dates', '正確な日程'] }, { k: 'horas', l: ['Horas por dia', 'Hours per day', '1日の時間'] }, { k: 'roteiro', l: ['Roteiro', 'Script', '台本'] },
  { k: 'quem', l: ['Quem vai falar', 'Who will speak', '話す人'] }, { k: 'verba', l: ['Orçamento', 'Budget', '予算'] }, { k: 'hotel', l: ['Hospedagem', 'Accommodation', '宿泊'] },
];
export const MOTIVOS: Op[] = [
  { k: 'area', l: ['Não é a minha área', '', ''], s: ['Palestra, seminário, corporativo', '', ''] },
  { k: 'agenda', l: ['Agenda ocupada', '', ''], s: ['Oferece outra data', '', ''] },
  { k: 'verba', l: ['Orçamento não fecha', '', ''], s: ['Agradece e encerra', '', ''] },
];
export const nomes = (ops: Op[], ks: string[], l: Lang = 'PT') => ks.map((k) => ops.find((o) => o.k === k)).filter((o): o is Op => !!o).map((o) => tx(o.l, l)).join(', ') || '–';

/* ---------- formatos ---------- */
export const rs = (n: number) => 'R$\u00a0' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const faixaTxt = (f: [number, number], l: Lang = 'PT') => (l === 'PT' ? `${rs(f[0])} a ${rs(f[1])}` : l === 'EN' ? `${rs(f[0]).replace(/\./g, ',')} to ${rs(f[1]).replace(/\./g, ',')}` : `${rs(f[0]).replace(/\./g, ',')}〜${rs(f[1]).replace(/\./g, ',')}`);
export const dinheiro = (n: number, l: Lang) => (l === 'PT' ? rs(n) : rs(n).replace(/\./g, ','));
export const dm = (iso: string) => { const p = iso.split('-'); return p.length === 3 ? `${p[2]}/${p[1]}` : '–'; };
export const periodo = (p: Pick<Pedido, 'ini' | 'fim'>) => (p.ini === p.fim || !p.fim ? dm(p.ini) : `${dm(p.ini)} a ${dm(p.fim)}`);
export const MES_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dml = (iso: string, l: Lang) => { const [, m, d] = iso.split('-').map(Number); return l === 'EN' ? `${d} ${MES_EN[m - 1]}` : `${m}月${d}日`; };
export const periodoL = (p: Pick<Pedido, 'ini' | 'fim'>, l: Lang) => (l === 'PT' ? periodo(p) : p.ini === p.fim || !p.fim ? dml(p.ini, l) : dml(p.ini, l) + (l === 'EN' ? ' to ' : '〜') + dml(p.fim, l));
export const maisDias = (n: number) => { const d = new Date(Date.now() + n * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/* ---------- inteligência de preços ---------- */
const FH: Record<Horas, number> = { h4: 0.8, h6: 1, h8: 1.25, ns: 1 };
// Peso da simultânea, inventado para o teste. Quem não sabe a diferença recebe uma faixa que cobre as duas.
export const SIMUL = 0.15;
const fi = (n: number) => 1 + 0.2 * (Math.max(2, n) - 2);
const arred = (n: number) => Math.round(n / 100) * 100;
export const cidadeL = (p: Pick<Pedido, 'cidade' | 'lugar'>, l: Lang) => (p.lugar ? rotulo(p.lugar, l) : p.cidade);
// Fora do Brasil, passagem e hospedagem não entram na conta: ficam com a produção.
export interface Sugestao { faixa: [number, number]; base: number; viagem: number; comparados: { t: Trabalho; rotulo: string }[]; confianca: string; pesou: string; certa: boolean; simul: boolean; duvida: ('horas' | 'formato')[] }

export function sugerir(e: Estado, p: Pick<Pedido, 'tipo' | 'idiomas' | 'dias' | 'horas' | 'cidade' | 'lugar'> & { formato?: string[] }): Sugestao {
  const tipo = p.tipo === 'outro' ? 'show' : p.tipo;
  const nI = p.idiomas.length;
  // Valor de um dia padrão em cada trabalho antigo, sem viagem, e quanto ele se parece com o pedido.
  const l = e.trabalhos.filter((t) => t.tipo === tipo).map((t) => {
    const dia = (t.valor - (t.viagem ? e.viagem : 0)) / (t.dias * FH[t.horas] * fi(t.idiomas) * (t.simul ? 1 + SIMUL : 1));
    const longe = Math.abs(Math.log(t.dias / p.dias)) * 1.5 + Math.abs(t.idiomas - nI) * 0.5 + Math.abs(FH[t.horas] - FH[p.horas]);
    return { t, dia, longe, peso: (t.origem === 'antigo' ? 1 : 2.5) / (0.35 + longe) };
  }).sort((a, b) => b.peso - a.peso);
  const soma = l.reduce((s, x) => s + x.peso, 0);
  const base = soma ? l.reduce((s, x) => s + x.dia * x.peso, 0) / soma : 1000;
  const viagem = distancia(p) === 'brasil' ? e.viagem : 0;
  const fmt = p.formato ?? [], simul = fmt.includes('simul') || (!fmt.length && p.tipo === 'musical');
  const duvida: Sugestao['duvida'] = [...(p.horas === 'ns' ? ['horas' as const] : []), ...(fmt.includes('ns') ? ['formato' as const] : [])];
  // Cada "não sei" abre a faixa: ela vai do caso mais leve ao mais pesado.
  const conta = (h: number, s: boolean) => base * p.dias * h * fi(nI) * (s ? 1 + SIMUL : 1) + viagem;
  const menor = conta(p.horas === 'ns' ? FH.h4 : FH[p.horas], simul), maior = conta(p.horas === 'ns' ? FH.h8 : FH[p.horas], simul || fmt.includes('ns'));
  const folga = l.length >= 3 ? 0.08 : 0.15;
  const pesou = [`${p.dias} ${p.dias === 1 ? 'dia' : 'dias'}`, `${nI} ${nI === 1 ? 'idioma' : 'idiomas'}`, p.horas === 'ns' ? 'horas a confirmar' : nomes(HORAS, [p.horas]).toLowerCase() + ' por dia'];
  if (simul) pesou.push('simultânea');
  if (viagem) pesou.push('viagem');
  return {
    faixa: [arred(menor * (1 - folga)), Math.max(arred(maior * (1 + folga)), arred(menor * (1 - folga)) + 100)],
    base: Math.round(base / 10) * 10, viagem, simul, duvida,
    comparados: l.slice(0, 3).map(({ t }) => ({ t, rotulo: t.origem === 'correcao' ? 'Sua correção' : t.dias > p.dias * 1.15 ? 'Maior' : t.dias < p.dias * 0.8 ? 'Menor' : 'Parecido' })),
    certa: l.filter((x) => x.longe < 1.5).length >= 2,
    confianca: duvida.length ? 'baixa' : l.length >= 4 ? 'alta' : l.length >= 2 ? 'média' : 'baixa', pesou: pesou.join(', '),
  };
}

export type Selo = { t: string; c: 'ok' | 'am' | 'cz' };
export function selo(e: Estado, p: Pedido): Selo {
  if (p.tipo === 'outro' || p.motivo === 'filtro') return { t: 'Fora do perfil', c: 'cz' };
  if (p.horas === 'ns' || p.formato.includes('ns') || p.material.includes('nada')) return { t: 'Falta informação', c: 'am' };
  const max = VERBA.find((v) => v.k === p.verba)!.max;
  if (max < sugerir(e, p).faixa[0]) return { t: 'Orçamento curto', c: 'am' };
  return { t: 'Combina', c: 'ok' };
}
export const SITUACAO: Record<Status, string> = { novo: 'Falta o seu sim', falta: 'Esperando o cliente', recusado: 'Recusado', proposta: 'Esperando o cliente', reservado: 'Data reservada', encerrado: 'Concluído', desistiu: 'Não seguiu' };
export const suaVez = (p: Pedido) => p.status === 'novo';
// O que faz o celular do Johnny tocar: só um pedido pronto para aprovar e uma data reservada.
export const avisa = (p: Pedido) => !p.lido && (p.status === 'novo' || p.status === 'reservado');
export const temEstudo = (p: Pedido) => p.material.includes('roteiro') || p.material.includes('letras');

/* ---------- textos que o cliente recebe ---------- */
const nome1 = (p: Pedido) => p.contato.trim().split(' ')[0] || 'Olá';
// A proposta que o site monta sozinho, a partir da faixa que o cliente já aceitou.
export interface Proposta { total: number; estudo: number; sinal: number }
export const valorSugerido = (e: Estado, p: Pedido) => { const f = p.faixa ?? sugerir(e, p).faixa; return Math.round((f[0] + f[1]) / 200) * 100; };
export function montar(e: Estado, p: Pedido, total: number): Proposta {
  const estudo = temEstudo(p) ? Math.min(e.estudo, total) : 0;
  // O estudo entra dentro do sinal: um pagamento só, e ele continua valendo mesmo se o cliente desistir.
  return { total, estudo, sinal: Math.min(total, Math.max(estudo, Math.round((total * e.sinal) / 100))) };
}
export function textoProposta(p: Pedido, total: number, dias: number): string {
  const f = distancia(p) === 'exterior' ? [' Passagem e hospedagem ficam por conta da produção.', ' Flights and accommodation are covered by the production.', '渡航費と宿泊費は制作側のご負担となります。'] : ['', '', ''];
  return tx([
    `${nome1(p)}, obrigado pelo convite. Posso fazer ${p.nome}, nas datas que você pediu, por ${dinheiro(total, 'PT')}.${f[0]} Abaixo estão o contrato e o sinal, que reserva a agenda. A proposta vale por ${dias} dias.`,
    `${nome1(p)}, thank you for the invitation. I can take on ${p.nome}, on the dates you asked for, for ${dinheiro(total, 'EN')}.${f[1]} The contract and the deposit that reserves my schedule are below. This quote is valid for ${dias} days.`,
    `${nome1(p)}様、ご依頼ありがとうございます。「${p.nome}」をご希望の日程で${dinheiro(total, 'JP')}にてお受けします。${f[2]}契約書と、日程を確保するための手付金は下記をご確認ください。お見積もりの有効期間は${dias}日間です。`,
  ], p.lang);
}
export function textoFalta(p: Pedido, ks: string[]): string {
  const l = nomes(PERGUNTAS, ks, p.lang).toLowerCase();
  return tx([`${nome1(p)}, para eu mandar a proposta certa, falta saber: ${l}.`, `${nome1(p)}, to send you the right quote, I still need: ${l}.`, `${nome1(p)}様、正確な目安をお伝えするために、次の点を教えてください：${l}。`], p.lang);
}
export function textoRecusa(p: Pedido, k: string): string {
  const n = nome1(p);
  const m: Record<string, Txt> = {
    area: [`${n}, obrigado por lembrar de mim. Hoje eu me dedico a esportes, shows e musicais, então este projeto pede outro profissional. Desejo um ótimo evento.`, `${n}, thank you for thinking of me. Today I focus on sports, concerts and musicals, so this project calls for another professional. I wish you a great event.`, `${n}様、お声がけありがとうございます。現在はスポーツ、コンサート、ミュージカルを専門としており、今回は別の通訳者の方が適していると思います。ご成功をお祈りしております。`],
    agenda: [`${n}, obrigado por lembrar de mim. Nestas datas já estou comprometido. Se o calendário mudar, me avise.`, `${n}, thank you for thinking of me. I am already booked on these dates. If the schedule changes, please let me know.`, `${n}様、お声がけありがとうございます。あいにくこの日程は先約がございます。日程が変わりましたら、ぜひお知らせください。`],
    verba: [`${n}, obrigado pelo convite. Com o orçamento previsto eu não consigo entregar o trabalho como ele merece. Fico à disposição para um próximo projeto.`, `${n}, thank you for the invitation. With the planned budget I could not deliver the work it deserves. I hope we can work together on a future project.`, `${n}様、ご依頼ありがとうございます。ご予算の範囲では十分なお仕事をお届けすることが難しい状況です。また次の機会にご一緒できれば幸いです。`],
  };
  return tx(m[k], p.lang);
}

/* ---------- exemplos ---------- */
export const exemplo = (tipo: Exclude<Tipo, 'outro'> = 'musical'): Omit<Pedido, 'id' | 'criado' | 'mexeu' | 'status' | 'lang'> => {
  const c = { flex: 'alguns', decide: 'mes', email: 'carla@exemplo.com', whats: '(11) 90000-0000' };
  if (tipo === 'esporte') return { ...c, tipo, nome: 'Copa Litoral', empresa: 'Liga Exemplo', fases: ['jogo', 'coletiva'], material: ['cronograma'], ini: '2027-06-03', fim: '2027-06-09', dias: 7, cidade: 'Santos, SP', lugar: { n: ['Santos', 'Santos', 'サントス'], r: 'SP', c: 'BR' }, horas: 'h6', idiomas: ['pt', 'es', 'ja'], formato: ['consec'], quem: ['elenco', 'imprensa'], verba: 'b', contato: 'Renato Alves', indicacao: 'Um preparador físico' };
  if (tipo === 'show') return { ...c, tipo, nome: 'Turnê de inverno', empresa: 'Norte Produções', fases: ['som', 'show'], material: ['cronograma'], ini: '2027-07-10', fim: '2027-07-22', dias: 6, cidade: 'Três cidades', lugar: undefined, horas: 'h8', idiomas: ['pt', 'en'], formato: ['consec'], quem: ['elenco', 'tecnica'], verba: 'b', contato: 'Júlia Prado', indicacao: 'Uma produtora' };
  return { ...c, tipo, nome: 'Noite de Estreia', empresa: 'Aurora Produções', fases: ['ensaio', 'estreia'], material: ['roteiro', 'letras'], ini: '2027-04-12', fim: '2027-04-30', dias: 12, cidade: 'São Paulo, SP', lugar: { n: ['São Paulo', 'São Paulo', 'サンパウロ'], r: 'SP', c: 'BR' }, horas: 'h6', idiomas: ['pt', 'en'], formato: ['simul', 'consec'], quem: ['direcao', 'elenco', 'imprensa'], verba: 'b', contato: 'Carla Menezes', indicacao: 'Um diretor musical' };
};

export function inicial(): Estado {
  const h = 36e5, n = Date.now();
  const t = (id: string, nome: string, tipo: Trabalho['tipo'], dias: number, idiomas: number, horas: Horas, viagem: boolean, valor: number): Trabalho => ({ id, nome, tipo, dias, idiomas, horas, viagem, valor, origem: 'antigo', simul: tipo === 'musical' });
  return {
    v: 2, faixaNaHora: true, sinal: 30, validade: 7, conta: '', aparelho: true, estudo: 600, conversa: 250, viagem: 900,
    aceita: { esporte: true, show: true, musical: true, outro: false },
    trabalhos: [
      t('m1', 'Musical A', 'musical', 10, 2, 'h6', false, 9500), t('m2', 'Musical B', 'musical', 14, 3, 'h6', false, 16500), t('m3', 'Audição C', 'musical', 3, 2, 'h8', false, 3900), t('m4', 'Musical D', 'musical', 20, 2, 'h6', false, 17800),
      t('e1', 'Torneio A', 'esporte', 8, 3, 'h6', true, 10900), t('e2', 'Coletiva B', 'esporte', 1, 2, 'h4', false, 950), t('e3', 'Delegação C', 'esporte', 5, 2, 'h8', true, 7500),
      t('s1', 'Show A', 'show', 2, 2, 'h8', false, 2700), t('s2', 'Turnê B', 'show', 7, 2, 'h8', true, 9700), t('s3', 'Concerto C', 'show', 4, 2, 'h6', false, 4300),
    ],
    aulas: [],
    pedidos: [
      { ...exemplo('musical'), nome: 'Cidade em Cena', contato: 'Bruno Lima', email: 'bruno@exemplo.com', empresa: 'Produtora Exemplo', id: 'ex1', exemplo: true, criado: n - 2 * h, mexeu: n - 2 * h, lang: 'PT', status: 'novo', faixa: [10500, 12300] },
      { ...exemplo('esporte'), id: 'ex2', exemplo: true, criado: n - 26 * h, mexeu: n - 20 * h, lang: 'PT', status: 'falta', horas: 'ns', perguntas: ['horas', 'hotel'], msg: 'Renato, para eu mandar a proposta certa, falta saber: horas por dia, hospedagem.', lido: true },
      { ...exemplo('show'), id: 'ex3', exemplo: true, criado: n - 50 * h, mexeu: n - 48 * h, lang: 'PT', status: 'proposta', faixa: [8000, 9400], total: 8700, estudo: 0, sinal: 2610, validade: 7, msg: 'Júlia, obrigado pelo convite. Posso fazer Turnê de inverno, nas datas que você pediu, por R$ 8.700. Abaixo estão o contrato e o sinal, que reserva a agenda. A proposta vale por 7 dias.', lido: true },
      { ...exemplo('show'), id: 'ex4', exemplo: true, tipo: 'outro', nome: 'Semana de Vendas', empresa: 'Empresa Exemplo', fases: [], material: [], ini: '2027-05-02', fim: '2027-05-02', dias: 1, cidade: 'Campinas, SP', lugar: undefined, contato: 'Paulo Dias', criado: n - 70 * h, mexeu: n - 70 * h, lang: 'PT', status: 'recusado', motivo: 'filtro', lido: true },
    ],
  };
}

/* ---------- guardar e avisar as outras telas ---------- */
const CHAVE = 'ji-teste-v2';
let atual: Estado | null = null;
const ouvintes = new Set<() => void>();
const avisar = () => ouvintes.forEach((f) => f());

function ler(): Estado {
  try {
    const s = JSON.parse(localStorage.getItem(CHAVE) ?? 'null');
    // Dados guardados antes do formato entrar na conta.
    if (s?.v === 2) return { ...s, trabalhos: s.trabalhos.map((t: Trabalho) => (t.simul === undefined ? { ...t, simul: t.tipo === 'musical' } : t)) };
  } catch { /* navegação privada */ }
  const s = inicial();
  try { localStorage.setItem(CHAVE, JSON.stringify(s)); } catch { /* ignora */ }
  return s;
}
export const estado = () => (atual ??= ler());
export function mudar(f: (e: Estado) => Estado) {
  atual = f(atual ? ler() : estado());
  try { localStorage.setItem(CHAVE, JSON.stringify(atual)); } catch { /* ignora */ }
  avisar();
}
export function assinar(f: () => void) {
  ouvintes.add(f);
  const s = (e: StorageEvent) => { if (e.key === CHAVE || e.key === null) { atual = ler(); f(); } };
  window.addEventListener('storage', s);
  return () => { ouvintes.delete(f); window.removeEventListener('storage', s); };
}
export const mudarPedido = (id: string, x: Partial<Pedido>) => mudar((e) => ({ ...e, pedidos: e.pedidos.map((p) => (p.id === id ? { ...p, mexeu: Date.now(), ...x } : p)) }));
export function criar(d: Omit<Pedido, 'id' | 'criado' | 'mexeu' | 'status'>, status: Status = 'novo'): string {
  const n = Date.now(), id = 'p' + n.toString(36);
  mudar((e) => ({ ...e, pedidos: [{ ...d, id, criado: n, mexeu: n, status }, ...e.pedidos] }));
  return id;
}
export const aprender = (p: Pedido, valor: number, origem: 'correcao' | 'final') => mudar((e) => ({
  ...e,
  trabalhos: [...e.trabalhos.filter((t) => t.id !== 'a-' + p.id), { id: 'a-' + p.id, nome: p.nome, tipo: p.tipo === 'outro' ? 'show' : p.tipo, dias: p.dias, idiomas: p.idiomas.length, horas: p.horas, viagem: distancia(p) === 'brasil', simul: p.formato.length ? p.formato.includes('simul') : p.tipo === 'musical', valor, origem }],
}));
export const recomecar = () => mudar((e) => ({ ...inicial(), conta: e.conta }));
