'use client';

// O lado do Johnny: um aviso, uma página, um toque. O resto é exceção e abre no lugar.
import React, { useEffect, useRef, useState } from 'react';
import {
  aprender, avisa, DECIDE, Estado, exemplo, faixaTxt, FASES, FLEX, FORMATO, HORAS, IDIOMAS, MATERIAL, montar, MOTIVOS, mudar, mudarPedido, nomes, Pedido, PERGUNTAS, periodo, QUEM,
  rs, selo, SITUACAO, suaVez, sugerir, textoFalta, textoProposta, textoRecusa, TIPOS, Trabalho, valorSugerido, VERBA, recomecar, Tipo, temEstudo, SIMUL,
} from '@/demo/store';
import { distancia } from '@/demo/lugar';
import { Acao, acompanhar, aoTopo, Botao, Campo, Carregando, Chave, Contador, Grupo, ir, Linhas, Mais, Marcas, Outro, Recado, Regua, rolarAte, Topo, Trilho, useEstado, useHash, useLargo } from '@/demo/ui';
import { useLanguage } from '@/context/LanguageContext';
import { ligar, mandar, situacao, SituacaoAviso } from '@/demo/avisos';
import { pedras } from '@/demo/Ficha';
import { Abre, Blocos, Icone, NomeBloco, Numero, Ponte, PonteMini, Selo, Sigla, Troca } from '@/marca/Marca';
import type { NomeIcone } from '@/marca/icones';

const quando = (n: number) => { const h = (Date.now() - n) / 36e5; return h < 0.05 ? 'agora' : h < 20 ? 'hoje' : h < 44 ? 'ontem' : `há ${Math.round(h / 24)} dias`; };
const numero = (s: string) => Number(s.replace(/\D/g, '')) || 0;
const ptOps = (l: string[], f = (k: string) => k) => l.map((k) => ({ k, l: [f(k), f(k), f(k)] as [string, string, string] }));
const MENU: [string, string, NomeIcone][] = [['', 'Pedidos', 'caixa'], ['precos', 'Preços', 'grafico'], ['aulas', 'Aulas', 'video'], ['ajustes', 'Ajustes', 'ajuste']];

export default function Painel() {
  const e = useEstado();
  const h = useHash();
  const largo = useLargo();
  const [novo, setNovo] = useState<string | null>(null);
  const visto = useRef(0);

  // Chegou novidade em outra aba ou no outro celular da apresentação: mostra na hora.
  const ultimo = e?.pedidos.find(avisa);
  const uId = ultimo?.id, uMexeu = ultimo?.mexeu ?? 0;
  useEffect(() => {
    if (!visto.current) { visto.current = Date.now() - 4000; }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (uId && uMexeu > visto.current) { visto.current = uMexeu; setNovo(uId); }
  }, [uId, uMexeu]);
  // Toque no aviso de verdade com o site já aberto.
  useEffect(() => {
    const f = (m: MessageEvent) => { if (typeof m.data?.abrir === 'string') ir(m.data.abrir ? `/p/${m.data.abrir}` : '/'); };
    navigator.serviceWorker?.addEventListener('message', f);
    return () => navigator.serviceWorker?.removeEventListener('message', f);
  }, []);

  if (!e || !h) return <div className="p-app"><Topo titulo="Pedidos" /><Carregando /></div>;
  const [, a, b] = h.split('/');
  if (a === 'aviso' || a === 'bloqueado') return <Bloqueada e={e} id={a !== 'aviso' ? novo ?? '' : b === 'ultimo' ? e.pedidos.find(suaVez)?.id ?? '' : b} />;
  if (!e.conta) return <Entrar />;
  const aba = a === 'p' ? '' : a === 'avisos' ? 'ajustes' : a;
  const p = a === 'p' ? e.pedidos.find((x) => x.id === b) : undefined;
  const aberto = p ?? (largo && !aba ? e.pedidos.find(suaVez) ?? e.pedidos[0] : undefined);
  const chegou = novo && novo !== aberto?.id ? e.pedidos.find((x) => x.id === novo && avisa(x)) : undefined;
  const i = Math.max(0, MENU.findIndex(([k]) => k === aba));
  const n = e.pedidos.filter(suaVez).length;
  return (
    <div className="j-app" data-pedido={p ? '' : undefined}>
      <nav className="j-nav" aria-label="Painel" style={{ '--i': i } as React.CSSProperties}>
        <span className="j-marca"><Sigla s={40} /><b>{e.conta === 'marcos' ? 'Marcos, administrador' : 'Johnny Ishibashi'}</b></span>
        <div><i aria-hidden="true" />{MENU.map(([k, t, ic]) => <button key={k} type="button" aria-current={k === aba ? 'page' : undefined} onClick={() => ir(`/${k}`)}><Icone n={ic} s={22} /><span>{t}</span>{!k && n > 0 && <em>{n}</em>}</button>)}</div>
      </nav>
      <div className="j-meio">
        {p && !largo && <Topo titulo="Pedidos" sair="Voltar para a lista" onSair={() => ir('/')} />}
        {chegou && <button type="button" className="j-chegou" onClick={() => { setNovo(null); ir(`/p/${chegou.id}`); }}><Sigla s={44} /><span><b>{chegou.status === 'reservado' ? 'Data reservada' : chegou.respondeu ? 'O cliente respondeu' : 'Pedido pronto para aprovar'}</b><small>{chegou.nome}</small></span><Icone n="seta" s={22} /></button>}
        {!aba && <div className="j-duas">{(!p || largo) && <Lista e={e} ativo={aberto?.id} />}{aberto && <UmPedido key={aberto.id} e={e} p={aberto} />}</div>}
        {aba === 'precos' && <Precos e={e} />}
        {aba === 'aulas' && <Aulas e={e} />}
        {aba === 'ajustes' && <Ajustes e={e} avisos={a === 'avisos'} />}
      </div>
    </div>
  );
}

/* ---------- celular bloqueado e entrada ---------- */
function Bloqueada({ e, id }: { e: Estado; id: string }) {
  const [d, setD] = useState<Date | null>(null);
  useEffect(() => {
    const f = () => setD(new Date());
    // eslint-disable-next-line react-hooks/set-state-in-effect
    f();
    const i = setInterval(f, 5000);
    return () => clearInterval(i);
  }, []);
  const p = e.pedidos.find((x) => x.id === id);
  const abrir = () => { mudar((s) => ({ ...s, conta: s.conta || 'johnny' })); ir(id ? `/p/${id}` : '/'); };
  return (
    <div className="j-lock">
      <div className="j-hora"><p>{d?.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p><strong>{d ? <Numero v={d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} /> : ' '}</strong></div>
      <Ponte escuro feitas={p ? pedras(p) : 0} atual={!!p} rotulo="Ponte do pedido" />
      <div className="j-lock-b">
        {p ? <button type="button" className="j-notif" onClick={abrir}><Sigla s={44} /><span><small>Johnny Ishibashi<em>agora</em></small><b>{p.status === 'reservado' ? 'Data reservada' : 'Pedido pronto para aprovar'}</b>{p.status === 'reservado' ? 'Contrato aceito e sinal pago.' : 'Só falta o seu sim.'}</span></button> : <p>Este é o celular do Johnny. Ele só toca quando um cliente já aceitou o valor.</p>}
        {p ? <p>Toque no aviso. Aqui não aparece valor nem nome de cliente.</p> : <button type="button" className="b-claro" onClick={abrir}><span>Abrir os pedidos</span><i><Icone n="seta" s={20} /></i></button>}
      </div>
    </div>
  );
}
function Entrar() {
  const entrar = (conta: 'johnny' | 'marcos') => mudar((e) => ({ ...e, conta }));
  return (
    <div className="j-entrar">
      <div><Ponte escuro feitas={0} atual={false} rotulo="Ponte" /></div>
      <div>
        <Sigla s={64} />
        <h1 className="d-h1">Entre uma vez só.</h1>
        <p className="d-sub">Depois a conta fica aberta neste aparelho. Só existem duas: a sua e a do Marcos, que cuida do site.</p>
        <div className="p-pe"><Botao onClick={() => entrar('johnny')}>Entrar como Johnny</Botao><button type="button" className="b-texto" onClick={() => entrar('marcos')}><span>Entrar como Marcos</span></button></div>
        <p className="d-nota">Na versão de teste não precisa digitar e-mail nem senha.</p>
      </div>
    </div>
  );
}

/* ---------- lista ---------- */
// A lista só se apresenta uma vez; ao voltar para ela, está parada no lugar.
let listaVista = false;
function Lista({ e, ativo }: { e: Estado; ativo?: string }) {
  const [nova] = useState(() => !listaVista);
  useEffect(() => { listaVista = true; }, []);
  const [velhos, setVelhos] = useState(false);
  const ord = [...e.pedidos].sort((x, y) => y.mexeu - x.mexeu);
  const vez = ord.filter(suaVez), anda = ord.filter((p) => ['falta', 'proposta', 'reservado'].includes(p.status)), fim = ord.filter((p) => ['recusado', 'encerrado', 'desistiu'].includes(p.status));
  const Item = (p: Pedido) => (
    <li key={p.id}><button type="button" aria-current={ativo === p.id ? 'true' : undefined} data-vez={suaVez(p) ? '' : undefined} onClick={() => ir(`/p/${p.id}`)}>
      <Blocos n={p.tipo as NomeBloco} s={34} />
      <span><b>{p.nome}</b><small>{periodo(p)}, {p.cidade}</small></span>
      <span className="j-dir"><b>{p.total ? rs(p.total) : p.faixa ? rs(valorSugerido(e, p)) : ''}</b><small>{p.motivo === 'filtro' ? 'O site recusou' : SITUACAO[p.status]}</small></span>
    </button></li>
  );
  return (
    <section className="j-lista" data-nova={nova ? '' : undefined}>
      <h1 className="d-h1">{vez.length === 0 ? 'Nada esperando você.' : vez.length === 1 ? '1 pedido espera o seu sim.' : `${vez.length} pedidos esperam o seu sim.`}</h1>
      {vez.length > 0 ? <ul>{vez.map(Item)}</ul> : <p className="d-sub">Quando um cliente aceitar um valor, o seu celular toca.</p>}
      {anda.length > 0 && <><h2 className="d-h2">Em andamento <small>sem nada para você fazer</small></h2><ul>{anda.map(Item)}</ul></>}
      {fim.length > 0 && <><Mais on={velhos} set={setVelhos}>Encerrados ({fim.length})</Mais><Abre on={velhos}><ul>{fim.map(Item)}</ul></Abre></>}
      <p className="d-nota">Nomes, eventos e valores são inventados.</p>
    </section>
  );
}

/* ---------- um pedido, uma página ---------- */
type Gaveta = '' | 'porque' | 'perguntar' | 'recusar';
function UmPedido({ e, p }: { e: Estado; p: Pedido }) {
  const s = sugerir(e, p), g = selo(e, p), sug = valorSugerido(e, p);
  const [v, setV] = useState(sug);
  const [gaveta, setGaveta] = useState<Gaveta>('');
  const [tudo, setTudo] = useState(false);
  const [ler, setLer] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [volta, setVolta] = useState<Pedido | null>(null);
  const gav = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!p.lido) mudarPedido(p.id, { lido: true, mexeu: p.mexeu }); }, [p.id, p.lido, p.mexeu]);
  useEffect(() => { if (!volta) return; const i = window.setTimeout(() => setVolta(null), 9000); return () => window.clearTimeout(i); }, [volta]);
  const pr = montar(e, p, v);
  const texto = msg ?? textoProposta(p, v, e.validade);
  const mudou = v !== sug;
  const acima = !!p.faixa && v > p.faixa[1];
  const resolver = (x: Partial<Pedido>) => { setVolta(p); mudarPedido(p.id, { enviado: Date.now(), ...x }); setGaveta(''); };
  const aprovar = () => { if (mudou) aprender(p, v, 'correcao'); resolver({ status: 'proposta', ...pr, msg: texto, validade: e.validade }); };
  const abrir = (k: Gaveta) => { setGaveta(gaveta === k ? '' : k); if (gaveta !== k) acompanhar(gav.current, 150); };
  const lim: [number, number] = [Math.floor((s.faixa[0] * 0.6) / 500) * 500, Math.ceil((Math.max(s.faixa[1], p.faixa?.[1] ?? 0) * 1.5) / 500) * 500];
  const novo = p.status === 'novo';

  return (
    <article className="j-pedido">
      <header>
        <div className="j-tit"><Blocos n={p.tipo as NomeBloco} s={46} /><div><h1>{p.nome}</h1><p>{[p.contato, p.empresa].filter(Boolean).join(', ')} · {p.respondeu && novo ? 'respondeu ' : ''}{quando(p.mexeu)}</p></div></div>
        <PonteMini feitas={pedras(p)} />
      </header>

      <Troca k={p.status} className="j-corpo" aoTrocar={aoTopo}>
        {novo ? (<>
          <section className="j-prop">
            <p className="j-aceitou">{p.faixa ? <><Icone n="ok" s={18} />O cliente aceitou: {faixaTxt(p.faixa)}</> : p.tipo === 'outro' ? <><Icone n="info" s={18} />Fora das suas áreas. O valor é um palpite.</> : <><Icone n="info" s={18} />O cliente ainda não viu o valor. Confira antes de aprovar.</>}</p>
            <label className="j-valor"><small>Proposta pronta</small><span><em>R$</em><b data-v={rs(v).slice(3)}><input aria-label="Valor da proposta em reais" inputMode="numeric" type="text" value={rs(v).slice(3)} onChange={(x) => { setV(numero(x.target.value)); setMsg(null); }} /></b><Icone n="edita" s={20} /></span></label>
            <Regua v={v} set={(n) => { setV(n); setMsg(null); }} faixa={p.faixa ?? s.faixa} min={lim[0]} max={lim[1]} />
            <div className="j-regua-l"><span>Arraste se quiser mudar</span><button type="button" className="b-texto" aria-expanded={gaveta === 'porque'} onClick={() => abrir('porque')}><span>Por que este valor?</span></button></div>
            <Abre on={mudou}><p className="j-aprende"><Icone n="grafico" s={18} /><span>{acima ? 'Acima do que o cliente aceitou: ele vai ver o novo valor antes de pagar. ' : ''}O site sugeriu {rs(sug)} e vai aprender com a sua mudança.</span></p></Abre>
            <dl className="j-fatos">
              <div><dt><Icone n="data" s={18} />Datas</dt><dd>{periodo(p)}<small>{p.dias} {p.dias === 1 ? 'dia' : 'dias'} de trabalho</small></dd></div>
              <div><dt><Icone n="lugar" s={18} />Cidade</dt><dd>{p.cidade}{distancia(p) !== 'perto' && <small>{distancia(p) === 'brasil' ? 'viagem já contada' : 'passagem e hotel à parte'}</small>}</dd></div>
              <div><dt><Icone n="fala" s={18} />Idiomas</dt><dd>{nomes(IDIOMAS, p.idiomas)}{p.formato.length > 0 && <small>{p.formato.includes('ns') ? 'formato a confirmar' : nomes(FORMATO, p.formato).toLowerCase()}</small>}</dd></div>
              <div><dt><Icone n="hora" s={18} />Por dia</dt><dd>{p.horas === 'ns' ? 'A confirmar' : nomes(HORAS, [p.horas])}</dd></div>
              <div><dt><Icone n="carteira" s={18} />Sinal</dt><dd>{rs(pr.sinal)}{pr.estudo > 0 && <small>{rs(pr.estudo)} são do estudo</small>}</dd></div>
              <div><dt><Icone n="arquivo" s={18} />Para estudar</dt><dd>{temEstudo(p) ? nomes(MATERIAL, p.material.filter((m) => m !== 'cronograma')) : p.material.includes('nada') ? 'Ainda não tem' : 'Nada'}</dd></div>
            </dl>
            {p.resposta && <Recado t={`${p.contato} respondeu`}>{p.resposta}</Recado>}
            <Mais on={ler} set={setLer}>Ler a mensagem que vai junto</Mais>
            <Abre on={ler}><Campo longo nome="Mensagem" dica={p.lang === 'PT' ? 'Já vem escrita. Mude se quiser.' : `O cliente escreveu em ${p.lang === 'EN' ? 'inglês' : 'japonês'}, então ela vai em ${p.lang === 'EN' ? 'inglês' : 'japonês'}.`} v={texto} set={setMsg} /></Abre>
          </section>
          <div className="j-decide">
            <Botao ic="ok" onClick={aprovar}>Aprovar e enviar</Botao>
            <Acao ic="duvida" on={gaveta === 'perguntar'} onClick={() => abrir('perguntar')}>Perguntar</Acao>
            <Acao ic="fecha" on={gaveta === 'recusar'} onClick={() => abrir('recusar')}>Recusar</Acao>
          </div>
        </>) : <Situacao e={e} p={p} volta={volta ? () => { mudarPedido(p.id, { ...volta, lido: true }); setVolta(null); } : undefined} />}
      </Troca>

      <div ref={gav}>
        <Abre on={novo && gaveta === 'porque'}><Porque e={e} p={p} /></Abre>
        <Abre on={novo && gaveta === 'perguntar'}><Perguntar p={p} ok={resolver} /></Abre>
        <Abre on={novo && gaveta === 'recusar'}><Recusar p={p} ok={resolver} /></Abre>
      </div>

      <Mais on={tudo} set={setTudo}>Ver o pedido completo</Mais>
      <Abre on={tudo}><Linhas l={([
        ['Tipo', [nomes(TIPOS, [p.tipo]), p.fases.length ? nomes(FASES[p.tipo], p.fases).toLowerCase() : ''].filter(Boolean).join(', ')], ['Datas', `${periodo(p)}, ${p.dias} ${p.dias === 1 ? 'dia' : 'dias'}`], ['Cidade', p.cidade], ['Idiomas', nomes(IDIOMAS, p.idiomas)], ['Formato', nomes(FORMATO, p.formato)],
        ['Horas', nomes(HORAS, [p.horas])], ['Quem fala', nomes(QUEM, p.quem)], ['Material', nomes(MATERIAL, p.material)], ['Orçamento', nomes(VERBA, [p.verba])], ['Decide', nomes(DECIDE, [p.decide])], ['Indicação', p.indicacao || '–'], ['Contato', [p.contato, p.email, p.whats].filter(Boolean).join(', ')], ['Situação', g.t], ['As datas mudam?', nomes(FLEX, [p.flex])], ['Quem produz', p.empresa || '–'],
      ] as [string, string][]).map(([a, b]): [string, string] => [a, b === '–' ? 'Não informado' : /^(Ainda não|Não) sei/.test(b) ? 'O cliente não sabe' : b])} /></Abre>
    </article>
  );
}

// Depois da resposta, a mesma página conta o que aconteceu e o que vem.
function Situacao({ e, p, volta }: { e: Estado; p: Pedido; volta?: () => void }) {
  const [v, setV] = useState(p.total ?? valorSugerido(e, p));
  const [anota, setAnota] = useState(false);
  const cliente = `/pedido?id=${p.id}`;
  const desfaz = volta && <button type="button" className="j-desfaz" onClick={volta}><Icone n="desfaz" s={18} /><span>Desfazer</span><i /></button>;
  if (p.status === 'proposta') return (
    <section className="j-foi">
      <div className="p-aprovou"><h2>Aprovado.</h2><Selo on s={76} /></div>
      <p>{p.contato.split(' ')[0]} recebeu a proposta de {rs(p.total ?? 0)}, com o contrato e o sinal. Você só volta aqui quando a data estiver reservada.</p>
      {desfaz}
      <Outro texto="Veja o que o cliente recebeu." href={cliente} botao="Ver o lado do cliente" />
    </section>
  );
  if (p.status === 'falta') return (
    <section className="j-foi"><h2>Pergunta enviada.</h2><Recado de t="Você perguntou">{p.msg}</Recado><p>Quando o cliente responder, o pedido volta pronto para o seu sim.</p>{desfaz}<Outro texto="Veja a pergunta do lado do cliente." href={cliente} botao="Ver o lado do cliente" /></section>
  );
  if (p.status === 'recusado') return (
    <section className="j-foi"><h2>{p.motivo === 'filtro' ? 'O site recusou por você.' : 'Recusado com educação.'}</h2>{p.msg ? <Recado de t="O cliente leu">{p.msg}</Recado> : <p>Este tipo de evento está fora das áreas que você aceita.</p>}{desfaz}{p.motivo === 'filtro' && <div className="p-pe"><Botao tipo="linha" ic={null} onClick={() => mudarPedido(p.id, { status: 'novo', motivo: undefined })}>Quero atender mesmo assim</Botao></div>}</section>
  );
  if (p.status === 'desistiu') return <section className="j-foi"><h2>O cliente não seguiu.</h2><p>Ele viu o valor{p.faixa ? ` (${faixaTxt(p.faixa)})` : ''} e parou ali, sem te chamar.{p.verba !== 'ns' ? ` Disse que caberia: ${nomes(VERBA, [p.verba]).toLowerCase()}.` : ''}</p></section>;
  if (p.status === 'encerrado') return <section className="j-foi"><h2>Trabalho concluído.</h2><p>Valor final de {rs(p.final ?? 0)}. Um pedido igual a este hoje sairia de {faixaTxt(sugerir(e, p).faixa)}.</p><div className="p-pe"><Botao tipo="linha" ic="grafico" onClick={() => ir('/precos')}>Ver meus preços</Botao></div></section>;
  return (
    <section className="j-foi">
      <Ponte feitas={5} rotulo="Ponte completa: data reservada" />
      <h2>Data reservada.</h2>
      <p>Contrato aceito e sinal de {rs(p.sinal ?? 0)} pago. Agora sim é hora de falar com {p.contato.split(' ')[0]} para começar.</p>
      <Linhas l={[['Datas', periodo(p)], ['Valor', rs(p.total ?? 0)], ['WhatsApp', p.whats || '–'], ['E-mail', p.email || '–']]} />
      <Mais on={anota} set={setAnota}>O trabalho acabou? Anote o valor final</Mais>
      <Abre on={anota}><div className="j-final"><Contador nome="Valor final" v={v} set={setV} min={100} max={200000} passo={100} formato={rs} /><Botao ic="ok" onClick={() => { aprender(p, v, 'final'); mudarPedido(p.id, { status: 'encerrado', final: v }); }}>Guardar e ensinar o site</Botao></div></Abre>
    </section>
  );
}

function Porque({ e, p }: { e: Estado; p: Pedido }) {
  const s = sugerir(e, p), fx = p.faixa ?? s.faixa, m = Math.max(...s.comparados.map((c) => c.t.valor), fx[1]);
  return (
    <section className="j-gav">
      <h2>Por que {faixaTxt(fx)}</h2>
      <p>O site comparou com os seus trabalhos mais parecidos. Este pedido entra na régua em verde.</p>
      <ul className="j-barras">
        {s.comparados.map(({ t, rotulo }, i) => <li key={t.id} style={{ '--w': t.valor / m, '--i': i } as React.CSSProperties}><span><b>{t.nome}</b><small>{t.dias} {t.dias === 1 ? 'dia' : 'dias'}, {t.idiomas} idiomas · {rotulo.toLowerCase()}</small></span><i /><em>{rs(t.valor)}</em></li>)}
        <li className="j-este" style={{ '--w': (fx[0] + fx[1]) / 2 / m, '--i': s.comparados.length } as React.CSSProperties}><span><b>{p.nome}</b><small>{s.pesou}</small></span><i /><em>{rs((fx[0] + fx[1]) / 2)}</em></li>
      </ul>
      <p className="d-nota">Base de {rs(s.base)} por dia{s.simul ? `, mais ${Math.round(SIMUL * 100)}% pela simultânea` : ''}{s.viagem ? `, mais ${rs(s.viagem)} de viagem` : distancia(p) === 'exterior' ? ', com passagem e hospedagem por conta da produção' : ''}. Confiança {s.confianca}.{s.duvida.length > 0 && ` O cliente não soube dizer ${s.duvida.map((d) => (d === 'horas' ? 'as horas por dia' : 'o formato')).join(' nem ')}, então a faixa ficou mais larga.`}</p>
    </section>
  );
}
function Perguntar({ p, ok }: { p: Pedido; ok: (x: Partial<Pedido>) => void }) {
  const [ks, setKs] = useState<string[]>(p.horas === 'ns' ? ['horas'] : ['roteiro']);
  const [msg, setMsg] = useState<string | null>(null);
  const texto = msg ?? textoFalta(p, ks);
  return (
    <section className="j-gav">
      <h2>O que você precisa saber?</h2>
      <Marcas varios ops={PERGUNTAS} v={ks} set={(v) => { setKs(v.length ? v : ks); setMsg(null); }} />
      <Campo longo nome="O cliente recebe" v={texto} set={setMsg} />
      <div className="p-pe"><Botao tipo="linha" ic="envia" onClick={() => ok({ status: 'falta', perguntas: ks, msg: texto })}>Enviar a pergunta</Botao></div>
    </section>
  );
}
function Recusar({ p, ok }: { p: Pedido; ok: (x: Partial<Pedido>) => void }) {
  const [k, setK] = useState('agenda');
  const [msg, setMsg] = useState<string | null>(null);
  const texto = msg ?? textoRecusa(p, k);
  return (
    <section className="j-gav">
      <h2>Recusar sem conversa longa</h2>
      <Trilho ops={MOTIVOS.map((m) => ({ k: m.k, l: [m.l[0], m.l[0], m.l[0]] }))} v={k} set={(v) => { setK(v); setMsg(null); }} />
      <Campo longo nome="O cliente recebe" v={texto} set={setMsg} />
      <div className="p-pe"><Botao tipo="linha" ic="envia" onClick={() => ok({ status: 'recusado', motivo: k, msg: texto })}>Enviar a recusa</Botao></div>
    </section>
  );
}

/* ---------- preços ---------- */
function Precos({ e }: { e: Estado }) {
  const [tipo, setTipo] = useState<Trabalho['tipo']>('musical');
  const [novo, setNovo] = useState(false);
  const [t, setT] = useState({ nome: '', dias: 5, idiomas: 2, valor: 5000, simul: false });
  const l = e.trabalhos.filter((y) => y.tipo === tipo);
  const m = Math.max(...l.map((x) => x.valor), 1);
  const base = sugerir(e, { ...exemplo('musical'), tipo: tipo as Tipo, dias: 5, cidade: 'São Paulo', horas: 'h6', idiomas: ['pt', 'en'] }).base;
  return (
    <section className="j-pag">
      <h1 className="d-h1">O que o site sabe do seu preço.</h1>
      <p className="d-sub">Cada trabalho seu ensina o site a sugerir melhor. O cliente só vê a faixa final, nunca esta tela.</p>
      <Trilho ops={TIPOS.slice(0, 3).map((o) => ({ k: o.k, l: [o.l[0].replace(' ou concerto', ''), '', ''] }))} v={tipo} set={(v) => setTipo(v as Trabalho['tipo'])} />
      <div className="j-base"><small>Base de um dia, com 2 idiomas, na consecutiva</small><strong><Numero v={rs(base)} /></strong></div>
      <ul className="j-barras" key={tipo}>
        {l.map((y, i) => <li key={y.id} className={y.origem !== 'antigo' ? 'j-este' : undefined} style={{ '--w': y.valor / m, '--i': i } as React.CSSProperties}><span><b>{y.nome}</b><small>{y.dias} {y.dias === 1 ? 'dia' : 'dias'}{y.origem === 'correcao' ? ' · sua correção' : y.origem === 'final' ? ' · valor final' : ''}</small></span><i /><em>{rs(y.valor)}</em></li>)}
      </ul>
      <Mais on={novo} set={setNovo}>Ensinar um trabalho antigo</Mais>
      <Abre on={novo}><div className="j-gav">
        <p>Na versão final, você manda foto, PDF ou planilha e o site lê sozinho.</p>
        <Campo nome="Nome (pode ser inventado)" v={t.nome} set={(nome) => setT({ ...t, nome })} />
        <div className="p-lado2"><Grupo nome="Dias"><Contador nome="Dias" v={t.dias} set={(dias) => setT({ ...t, dias })} /></Grupo><Grupo nome="Idiomas"><Contador nome="Idiomas" v={t.idiomas} max={4} set={(idiomas) => setT({ ...t, idiomas })} /></Grupo></div>
        <Grupo nome="Foi simultânea?"><Trilho ops={[{ k: 'sim', l: ['Sim', '', ''] }, { k: 'nao', l: ['Não', '', ''] }]} v={t.simul ? 'sim' : 'nao'} set={(v) => setT({ ...t, simul: v === 'sim' })} /></Grupo>
        <Campo nome="Quanto você cobrou" modo="numeric" v={rs(t.valor)} set={(x) => setT({ ...t, valor: numero(x) })} />
        <div className="p-pe"><Botao ic="ok" onClick={() => { if (!t.valor) return; mudar((s) => ({ ...s, trabalhos: [...s.trabalhos, { ...t, id: 'n' + Date.now(), nome: t.nome || 'Trabalho sem nome', tipo, horas: 'h6', viagem: false, origem: 'antigo' }] })); setNovo(false); }}>Ensinar ao site</Botao></div>
      </div></Abre>
      <p className="d-nota">Valores inventados. Os de verdade entram depois da nossa conversa.</p>
    </section>
  );
}

const Aulas = ({ e }: { e: Estado }) => (
  <section className="j-pag">
    <h1 className="d-h1">{e.aulas.length ? 'Conversas já marcadas e pagas.' : 'Nenhuma conversa marcada.'}</h1>
    <p className="d-sub">{e.aulas.length ? 'Nada de aula de teste de graça.' : 'Quando um aluno marcar e pagar, a conversa aparece aqui.'}</p>
    <ul className="j-aulas">{e.aulas.map((a) => <li key={a.id}><Blocos n="aula" s={42} /><div><b>{a.dia}, {a.hora}</b><p>{a.nome}. {a.para}, nível: {a.nivel.toLowerCase()}.{a.quando ? ` Usa em: ${a.quando}.` : ''}</p></div><em>{rs(a.valor)}</em></li>)}</ul>
    <Outro texto="Marque uma conversa como se fosse um aluno." href="/aulas/marcar" botao="Ser o aluno" />
  </section>
);

/* ---------- ajustes ---------- */
function Ajustes({ e, avisos }: { e: Estado; avisos: boolean }) {
  const [ok, setOk] = useState(false);
  const { setLanguage } = useLanguage();
  const frase = `Oi! Para eu te responder mais rápido, conta aqui o que você precisa. ${e.faixaNaHora ? 'O valor aparece na hora' : 'Leva dois minutos'}: ${typeof window === 'undefined' ? '' : window.location.origin}/pedir`;
  const av = useRef<HTMLDivElement>(null);
  useEffect(() => { if (avisos) window.setTimeout(() => rolarAte(av.current, 90), 200); }, [avisos]);
  return (
    <section className="j-pag j-ajustes">
      <h1 className="d-h1">Do seu jeito.</h1>
      <div ref={av}><Avisos /></div>
      <div className="j-bloco"><h2>Faixa na hora</h2>
        <Chave on={e.faixaNaHora} set={(b) => mudar((s) => ({ ...s, faixaNaHora: b }))} texto={e.faixaNaHora ? 'O cliente vê uma estimativa e só quem aceita chega até você.' : 'O cliente não vê valor nenhum. Todo pedido chega para você conferir.'}>Mostrar a faixa de preço ao cliente</Chave>
        <p className="d-nota">Ela sai sempre como estimativa, e nada é cobrado antes do seu sim. Se houver poucos trabalhos parecidos, o site não mostra número.</p>
      </div>
      <div className="j-bloco"><h2>O que você aceita</h2>{TIPOS.map((o) => <Chave key={o.k} on={e.aceita[o.k]} set={(b) => mudar((s) => ({ ...s, aceita: { ...s.aceita, [o.k]: b } }))} texto={o.s?.[0]}>{o.l[0]}</Chave>)}</div>
      <div className="j-bloco"><h2>Seus valores</h2><div className="p-lado2">
        <Grupo nome="Estudo do material"><Contador nome="Estudo" v={e.estudo} passo={50} min={0} max={10000} formato={rs} set={(v) => mudar((s) => ({ ...s, estudo: v }))} /></Grupo>
        <Grupo nome="Primeira conversa de aula"><Contador nome="Conversa" v={e.conversa} passo={50} min={0} max={10000} formato={rs} set={(v) => mudar((s) => ({ ...s, conversa: v }))} /></Grupo></div>
        <Grupo nome="Sinal para reservar a data"><Trilho ops={ptOps(['20', '30', '50'], (k) => `${k}%`)} v={String(e.sinal)} set={(k) => mudar((s) => ({ ...s, sinal: Number(k) }))} /></Grupo>
        <Grupo nome="A proposta vale por"><Trilho ops={ptOps(['3', '7', '15'], (k) => `${k} dias`)} v={String(e.validade)} set={(k) => mudar((s) => ({ ...s, validade: Number(k) }))} /></Grupo>
      </div>
      <div className="j-bloco"><h2>Alguém chamou no WhatsApp?</h2><Recado>{frase}</Recado><div className="p-pe"><Botao tipo="linha" ic={ok ? 'ok' : 'copia'} onClick={async () => { try { await navigator.clipboard.writeText(frase); setOk(true); window.setTimeout(() => setOk(false), 2200); } catch { setOk(false); } }}>{ok ? 'Frase copiada' : 'Copiar a frase'}</Botao></div></div>
      {e.conta === 'marcos' && <div className="j-bloco"><h2>Aparelhos com acesso</h2><Chave on={e.aparelho} set={(b) => mudar((s) => ({ ...s, aparelho: b }))} texto={e.aparelho ? 'Desligue se o celular for perdido.' : 'Sem acesso. Ele precisa entrar de novo.'}>iPhone do Johnny</Chave></div>}
      <div className="p-dois"><button type="button" className="b-texto" onClick={() => { recomecar(); setLanguage('PT'); ir('/'); }}><span>Recomeçar o teste do zero</span></button><button type="button" className="b-texto" onClick={() => { mudar((s) => ({ ...s, conta: '' })); ir('/'); }}><span>Sair da conta</span></button></div>
    </section>
  );
}
function Avisos() {
  const [s, setS] = useState<SituacaoAviso | null>(null);
  const [m, setM] = useState('');
  const [ocupado, setOcupado] = useState(false);
  useEffect(() => { situacao().then(setS).catch(() => setS('sem')); }, []);
  const simular = async () => {
    const tipos = ['musical', 'esporte', 'show'] as const;
    const x = exemplo(tipos[Math.floor(Math.random() * 3)]);
    let id = '';
    mudar((st) => { const faixa = sugerir(st, x).faixa; const n = Date.now(); id = 'p' + n.toString(36); return { ...st, pedidos: [{ ...x, id, criado: n, mexeu: n, lang: 'PT', status: 'novo', faixa }, ...st.pedidos] }; });
    setOcupado(true);
    setM('Pronto. Bloqueie o celular agora: o aviso chega em alguns segundos.');
    const ok = await mandar(id, 6);
    setOcupado(false);
    setM(ok ? 'Aviso enviado. Toque nele para abrir o pedido.' : 'O aviso não saiu desta vez, mas o pedido está na sua lista.');
  };
  return (
    <div className="j-bloco">
      <h2>Aviso no celular</h2>
      {s === 'ligado' && <><p>Ligado. Toque no botão e bloqueie a tela: um pedido de mentira chega como aviso de verdade.</p><div className="p-pe"><Botao ic="sino" ocupado={ocupado} onClick={simular}>Simular um pedido novo</Botao></div></>}
      {s === 'desligado' && <><p>O celular só toca quando um pedido está pronto para o seu sim ou uma data foi reservada.</p><div className="p-pe"><Botao ic="sino" ocupado={ocupado} onClick={async () => { setOcupado(true); try { setS(await ligar()); } catch { setM('Este navegador não deixou ligar os avisos.'); } setOcupado(false); }}>Ligar avisos</Botao></div></>}
      {s === 'instalar' && <><p>No iPhone, o site primeiro vira um ícone. É uma vez só:</p><ol><li>No Safari, toque em <b>Compartilhar</b>, o quadrado com a seta.</li><li>Toque em <b>Adicionar à Tela de Início</b>.</li><li>Abra pelo ícone verde <b>Pedidos</b> e volte aqui.</li></ol><p className="d-nota">Precisa do iPhone com o sistema 16.4 ou mais novo.</p></>}
      {s === 'bloqueado' && <p>Os avisos deste site estão bloqueados neste aparelho. Libere nos ajustes do celular e volte aqui.</p>}
      {s === 'sem' && <p>Este navegador não recebe avisos. No iPhone use o Safari, e no computador use o Chrome.</p>}
      <Abre on={!!m}><Recado>{m}</Recado></Abre>
      {s && s !== 'ligado' && <button type="button" className="b-texto" onClick={() => ir('/aviso/ultimo')}><span>Ver como o aviso aparece</span></button>}
    </div>
  );
}
