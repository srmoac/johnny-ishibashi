'use client';

// O lado do Johnny: pedidos, resposta em um toque, aviso e inteligência de preços.
import React, { useEffect, useRef, useState } from 'react';
import {
  aprender, criar, DECIDE, Estado, exemplo, faixaTxt, FASES, FORMATO, HORAS, IDIOMAS, MATERIAL, MOTIVOS, mudar, mudarPedido, nomes, Pedido, PERGUNTAS, periodo,
  rs, selo, SITUACAO, suaVez, sugerir, textoFaixa, textoFalta, textoRecusa, TIPOS, Trabalho, VERBA, recomecar, Tipo,
} from '@/demo/store';
import { Bt, Caixa, Campo, Carregando, Cartoes, Chips, Feito, Grupo, ir, Linhas, Tela, Topo, useEstado, useHash } from '@/demo/ui';
import { ligar, mandar, situacao, SituacaoAviso } from '@/demo/avisos';

const quando = (n: number) => { const h = (Date.now() - n) / 36e5; return h < 0.05 ? 'Chegou agora' : h < 20 ? 'Chegou hoje' : h < 44 ? 'Chegou ontem' : `Há ${Math.round(h / 24)} dias`; };
const numero = (s: string) => Number(s.replace(/\D/g, '')) || 0;
const IDIOMA_MSG = { PT: '', EN: 'O cliente escreveu em inglês, então a resposta vai em inglês.', JP: 'O cliente escreveu em japonês, então a resposta vai em japonês.' };

export default function Painel() {
  const e = useEstado();
  const h = useHash();
  const [novo, setNovo] = useState<string | null>(null);
  const visto = useRef(0);

  // Chegou pedido em outra aba ou no outro celular da apresentação: mostra o aviso na hora.
  const ultimo = e?.pedidos.find((p) => suaVez(p) && !p.lido);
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

  if (!e || !h) return <div className="d-app"><Topo titulo="Pedidos" /><Carregando /></div>;
  const [, a, b, c] = h.split('/');
  if (a === 'aviso' || a === 'bloqueado') return <Bloqueada id={a !== 'aviso' ? novo ?? '' : b === 'ultimo' ? e.pedidos.find((x) => x.status === 'novo')?.id ?? '' : b} />;
  if (!e.conta) return <Entrar />;
  const p = a === 'p' ? e.pedidos.find((x) => x.id === b) : undefined;
  const faixa = novo !== b || c ? e.pedidos.find((x) => x.id === novo && !x.lido) : undefined;
  return (
    <div className="d-app">
      <Topo titulo="Pedidos" acao={a ? 'Voltar' : undefined} onAcao={() => ir(c && p ? `/p/${b}` : '/')} />
      {faixa && <button type="button" className="d-banner" onClick={() => { setNovo(null); ir(`/p/${novo}`); }}><i>JI</i><span><b>{faixa.status === 'novo' && !faixa.respondeu ? 'Pedido novo' : 'Novidade em um pedido'}</b>Toque para ver.</span></button>}
      {p ? <UmPedido key={p.id + (c ?? '')} e={e} p={p} v={c} /> : a === 'precos' ? <Precos e={e} /> : a === 'aulas' ? <Aulas e={e} /> : a === 'avisos' ? <Avisos /> : a === 'regras' ? <Regras e={e} /> : a === 'link' ? <LinkPronto /> : <Lista e={e} />}
      {!a && <Menu />}
    </div>
  );
}

function Bloqueada({ id }: { id: string }) {
  const [d, setD] = useState<Date | null>(null);
  useEffect(() => {
    const f = () => setD(new Date());
    // eslint-disable-next-line react-hooks/set-state-in-effect
    f();
    const i = setInterval(f, 5000);
    return () => clearInterval(i);
  }, []);
  const abrir = () => { mudar((e) => ({ ...e, conta: e.conta || 'johnny' })); ir(id ? `/p/${id}` : '/'); };
  return (
    <div className="d-lock">
      <div><p>{d?.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p><strong>{d?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</strong></div>
      {id ? (
        <div className="d-lock-b">
          <button type="button" className="d-notif" onClick={abrir}><i>JI</i><span><small>Johnny Ishibashi<em>agora</em></small><b>Pedido novo</b>Combina com você. Toque para ver.</span></button>
          <p>Toque no aviso. Na tela bloqueada não aparece valor nem nome de cliente.</p>
        </div>
      ) : <div className="d-lock-b"><p>Celular do Johnny. Quando o cliente enviar o pedido, o aviso aparece aqui.</p><button type="button" className="d-lock-s" onClick={abrir}>Abrir os pedidos</button></div>}
    </div>
  );
}

function Entrar() {
  const entrar = (conta: 'johnny' | 'marcos') => mudar((e) => ({ ...e, conta }));
  return (
    <div className="d-app">
      <Tela titulo="Entre na sua conta." texto="Só na primeira vez. Depois ela fica aberta neste aparelho." pe={<><Bt onClick={() => entrar('johnny')}>Entrar como Johnny</Bt><Bt fraco onClick={() => entrar('marcos')}>Entrar como Marcos (administrador)</Bt></>}>
        <div className="d-icone">JI</div>
        <Linhas l={[['E-mail', 'johnny@exemplo.com'], ['Senha', '••••••••••']]} />
        <p className="d-nota">Na versão de teste não precisa digitar nada: é só tocar em Entrar.</p>
        <Caixa verde t="Só existem duas contas">A sua e a do Marcos, que cuida do site.</Caixa>
      </Tela>
    </div>
  );
}

function Lista({ e }: { e: Estado }) {
  const l = [...e.pedidos].sort((x, y) => Number(suaVez(y)) - Number(suaVez(x)) || y.mexeu - x.mexeu);
  const n = l.filter(suaVez).length;
  return (
    <Tela tag={e.conta === 'marcos' ? 'Marcos · administrador' : 'Olá, Johnny'} titulo={n === 0 ? 'Nada para responder.' : n === 1 ? '1 pedido espera você.' : `${n} pedidos esperam você.`}>
      <ul className="d-lista">
        {l.map((p) => {
          const s = selo(e, p);
          return (
            <li key={p.id}><button type="button" data-vez={suaVez(p) ? '' : undefined} onClick={() => ir(`/p/${p.id}`)}>
              <span><b>{p.nome}{p.exemplo ? ' (exemplo)' : ''}</b><small>{nomes(TIPOS, [p.tipo])}, {p.cidade}, {periodo(p)}</small></span>
              <span className="d-dir"><em className={`d-selo d-${s.c}`}>{s.t}</em><small>{p.status === 'recusado' && p.motivo === 'filtro' ? 'Recusado pelo site' : SITUACAO[p.status]}</small></span>
            </button></li>
          );
        })}
      </ul>
      <p className="d-nota">Nomes, eventos e valores são inventados.</p>
    </Tela>
  );
}
const Menu = () => (
  <nav className="d-menu" aria-label="Mais">
    {[['/precos', 'Meus preços', 'O que o site aprendeu'], ['/aulas', 'Aulas', 'Conversas marcadas'], ['/avisos', 'Aviso no celular', 'Receba um de verdade'], ['/regras', 'Minhas regras', 'O que aceitar e recusar'], ['/link', 'Link para mandar', 'Para quem chama no WhatsApp']].map(([h, t, s]) => (
      <button key={h} type="button" onClick={() => ir(h)}><b>{t}</b><small>{s}</small></button>
    ))}
  </nav>
);

function UmPedido({ e, p, v }: { e: Estado; p: Pedido; v?: string }) {
  const s = sugerir(e, p);
  const g = selo(e, p);
  useEffect(() => { if (!v && !p.lido) mudarPedido(p.id, { lido: true, mexeu: p.mexeu }); }, [v, p.id, p.lido, p.mexeu]);
  const ok = (x: Partial<Pedido>) => { mudarPedido(p.id, x); ir(`/p/${p.id}/ok`); };

  if (v === 'faixa') return <MandarFaixa p={p} s={s.faixa} ok={ok} />;
  if (v === 'porque') return <Porque e={e} p={p} />;
  if (v === 'falta') return <PedirFalta p={p} ok={ok} />;
  if (v === 'recusar') return <Recusar p={p} ok={ok} />;
  if (v === 'proposta') return <Proposta e={e} p={p} ok={ok} />;
  if (v === 'fechar') return <Fechar e={e} p={p} />;
  if (v === 'ok') return (
    <Tela tag="Enviado" titulo="Pode voltar ao que estava fazendo." texto={p.status === 'faixa' ? 'Se o cliente aceitar a faixa, você recebe outro aviso. Se ele não responder em 7 dias, o pedido se encerra sozinho.' : p.status === 'falta' ? 'Quando o cliente responder, o pedido volta para a sua lista.' : p.status === 'proposta' ? 'A data só fica reservada com o contrato aceito e o sinal pago.' : 'O cliente recebeu a sua resposta.'}>
      <Feito />
      <div className="d-troca"><span>Veja o que o cliente recebeu.</span><Bt href={`/pedido?id=${p.id}`}>Ver o lado do cliente</Bt></div>
      <div className="d-pe"><Bt fraco onClick={() => ir('/')}>Ver outros pedidos</Bt></div>
    </Tela>
  );

  return (
    <Tela titulo={p.nome} pe={
      p.status === 'novo' ? <><Bt onClick={() => ir(`/p/${p.id}/faixa`)}>Mandar faixa</Bt><Bt fraco onClick={() => ir(`/p/${p.id}/falta`)}>Pedir o que falta</Bt><Bt fraco onClick={() => ir(`/p/${p.id}/recusar`)}>Recusar com educação</Bt></>
        : p.status === 'estudo' ? <Bt onClick={() => ir(`/p/${p.id}/proposta`)}>Fazer a proposta</Bt>
          : p.status === 'reservado' ? <Bt onClick={() => ir(`/p/${p.id}/fechar`)}>Trabalho feito: anotar o valor final</Bt>
            : p.status === 'recusado' && p.motivo === 'filtro' ? <Bt fraco onClick={() => mudarPedido(p.id, { status: 'novo', motivo: undefined })}>Quero atender mesmo assim</Bt>
              : <Bt fraco href={`/pedido?id=${p.id}`}>Ver o lado do cliente</Bt>
    }>
      <p className="d-selos"><em className={`d-selo d-${g.c}`}>{g.t}</em><small>{p.respondeu && p.status === 'novo' ? 'O cliente respondeu' : quando(p.criado)}</small></p>
      {p.status !== 'novo' && <Caixa verde t={p.motivo === 'filtro' ? 'O site recusou por você' : SITUACAO[p.status]}>{
        p.status === 'estudo' ? (p.estudo ? `O cliente pagou ${rs(p.estudo)} pelo estudo. Leia o material e mande a proposta.` : 'O cliente aceitou a faixa. Mande a proposta.')
          : p.status === 'reservado' ? `Contrato aceito e sinal de ${rs(p.sinal ?? 0)} pago. As datas são deste projeto.`
            : p.status === 'encerrado' ? `Valor final: ${rs(p.final ?? 0)}. O site já aprendeu com ele.`
              : p.motivo === 'filtro' ? 'Este tipo de evento está fora das áreas que você aceita. O cliente recebeu uma resposta educada.'
                : p.msg ?? 'Nada a fazer agora.'}</Caixa>}
      <Linhas l={[
        ['Tipo', [nomes(TIPOS, [p.tipo]), p.fases.length ? nomes(FASES[p.tipo], p.fases).toLowerCase() : ''].filter(Boolean).join(', ')], ['Datas', `${periodo(p)}, ${p.dias} ${p.dias === 1 ? 'dia' : 'dias'}`], ['Cidade', p.cidade], ['Idiomas', nomes(IDIOMAS, p.idiomas)], ['Formato', nomes(FORMATO, p.formato)],
        ['Horas', nomes(HORAS, [p.horas]) + (p.horas === 'ns' ? '' : ' por dia')], ['Material', nomes(MATERIAL, p.material)], ['Orçamento', nomes(VERBA, [p.verba])], ['Decide', nomes(DECIDE, [p.decide])], ['Indicação', p.indicacao || '–'], ['Contato', [p.contato, p.empresa].filter(Boolean).join(', ')],
      ]} />
      {p.status === 'novo' && p.tipo !== 'outro' && (
        <div className="d-faixa"><small>Faixa sugerida</small><strong>{faixaTxt(s.faixa)}</strong><small>O cliente não vê. Ajuste antes de mandar.</small><button type="button" onClick={() => ir(`/p/${p.id}/porque`)}>Por que este valor?</button></div>
      )}
      {p.faixa && p.status !== 'novo' && <p className="d-nota">Faixa enviada: {faixaTxt(p.faixa)}.</p>}
    </Tela>
  );
}

function Porque({ e, p }: { e: Estado; p: Pedido }) {
  const s = sugerir(e, p);
  return (
    <Tela tag={p.nome} titulo="A faixa sugerida e o porquê." pe={<><Bt onClick={() => ir(`/p/${p.id}/faixa`)}>Confirmar faixa</Bt><Bt fraco onClick={() => ir(`/p/${p.id}/faixa`)}>Corrigir valor</Bt></>}>
      <div className="d-valor"><small>Sugestão do site</small><strong>{faixaTxt(s.faixa)}</strong><small>O cliente não vê</small></div>
      <h2 className="d-h2">Comparado com</h2>
      <ul className="d-comp">{s.comparados.map(({ t, rotulo }) => <li key={t.id}><span><b>{t.nome}</b><small>{t.dias} {t.dias === 1 ? 'dia' : 'dias'}, {t.idiomas} idiomas, {rs(t.valor)}</small></span><em className={`d-selo d-${rotulo === 'Parecido' || rotulo === 'Sua correção' ? 'ok' : 'cz'}`}>{rotulo}</em></li>)}</ul>
      <Linhas l={[['O que pesou', s.pesou], ['Base por dia', rs(s.base)], ...(s.viagem ? [['Viagem', rs(s.viagem)] as [string, string]] : []), ['Confiança', s.confianca]]} />
    </Tela>
  );
}

function MandarFaixa({ p, s, ok }: { p: Pedido; s: [number, number]; ok: (x: Partial<Pedido>) => void }) {
  const [de, setDe] = useState(String(s[0]));
  const [ate, setAte] = useState(String(s[1]));
  const [val, setVal] = useState(['7']);
  const [msg, setMsg] = useState<string | null>(null);
  const f: [number, number] = [numero(de), numero(ate)];
  const mudou = f[0] !== s[0] || f[1] !== s[1];
  const ruim = f[0] <= 0 || f[1] < f[0];
  const texto = msg ?? textoFaixa(p, f, Number(val[0]));
  return (
    <Tela tag="Mandar faixa" titulo="Está certo assim?" pe={<>{ruim && <p className="d-erro" role="alert">O segundo valor precisa ser maior que o primeiro.</p>}<Bt off={ruim} onClick={() => { if (mudou) aprender(p, (f[0] + f[1]) / 2, 'correcao'); ok({ status: 'faixa', faixa: f, validade: Number(val[0]), msg: texto }); }}>Enviar</Bt></>}>
      <div className="d-dois">
        <Campo nome="De"><input inputMode="numeric" value={rs(f[0])} onChange={(x) => { setDe(x.target.value); setMsg(null); }} /></Campo>
        <Campo nome="Até"><input inputMode="numeric" value={rs(f[1])} onChange={(x) => { setAte(x.target.value); setMsg(null); }} /></Campo>
      </div>
      {mudou && !ruim && <Caixa verde t="O site vai aprender">Você corrigiu a sugestão de {faixaTxt(s)}. A próxima já leva isso em conta.</Caixa>}
      <Grupo nome="Vale por"><Chips v={val} set={(v) => { setVal(v); setMsg(null); }} ops={['3', '7', '15'].map((k) => ({ k, l: [`${k} dias`, `${k} dias`, `${k} dias`] }))} /></Grupo>
      <Campo nome="Texto que o cliente recebe" dica={IDIOMA_MSG[p.lang] || 'Já vem escrito. Mude se quiser.'}><textarea rows={7} value={texto} onChange={(x) => setMsg(x.target.value)} /></Campo>
    </Tela>
  );
}

function PedirFalta({ p, ok }: { p: Pedido; ok: (x: Partial<Pedido>) => void }) {
  const [ks, setKs] = useState<string[]>(p.horas === 'ns' ? ['horas'] : ['roteiro']);
  const [msg, setMsg] = useState<string | null>(null);
  const texto = msg ?? textoFalta(p, ks);
  return (
    <Tela tag="Pedir o que falta" titulo="O que você precisa saber?" texto="Toque no que falta. O site pergunta por você." pe={<Bt off={!ks.length} onClick={() => ok({ status: 'falta', perguntas: ks, msg: texto })}>Enviar pergunta</Bt>}>
      <Grupo nome="Falta"><Chips varios ops={PERGUNTAS} v={ks} set={(v) => { setKs(v); setMsg(null); }} /></Grupo>
      <Campo nome="Texto que o cliente recebe" dica={IDIOMA_MSG[p.lang]}><textarea rows={5} value={texto} onChange={(x) => setMsg(x.target.value)} /></Campo>
    </Tela>
  );
}

function Recusar({ p, ok }: { p: Pedido; ok: (x: Partial<Pedido>) => void }) {
  const [k, setK] = useState('agenda');
  const [msg, setMsg] = useState<string | null>(null);
  const texto = msg ?? textoRecusa(p, k);
  return (
    <Tela tag="Recusar" titulo="Sem culpa e sem conversa longa." pe={<Bt onClick={() => ok({ status: 'recusado', motivo: k, msg: texto })}>Enviar</Bt>}>
      <Cartoes ops={MOTIVOS.map((m) => ({ ...m, l: [m.l[0], m.l[0], m.l[0]], s: m.s && [m.s[0], m.s[0], m.s[0]] }))} v={k} set={(v) => { setK(v); setMsg(null); }} />
      <Campo nome="Texto que o cliente recebe" dica={IDIOMA_MSG[p.lang]}><textarea rows={6} value={texto} onChange={(x) => setMsg(x.target.value)} /></Campo>
    </Tela>
  );
}

function Proposta({ e, p, ok }: { e: Estado; p: Pedido; ok: (x: Partial<Pedido>) => void }) {
  const f = p.faixa ?? sugerir(e, p).faixa;
  const [tot, setTot] = useState(String(Math.round((f[0] + f[1]) / 200) * 100));
  const [pc, setPc] = useState(['30']);
  const total = numero(tot), estudo = p.estudo ?? 0, sinal = Math.round((total * Number(pc[0])) / 100);
  return (
    <Tela tag={p.nome} titulo="Mande a proposta." texto="O contrato já vai junto, com as regras de desistência." pe={<Bt off={total <= estudo} onClick={() => ok({ status: 'proposta', total: total - estudo, sinal })}>Enviar proposta</Bt>}>
      <Campo nome="Valor do projeto" dica={`Você mandou a faixa de ${faixaTxt(f)}.`}><input inputMode="numeric" value={rs(total)} onChange={(x) => setTot(x.target.value)} /></Campo>
      <Grupo nome="Sinal para reservar a data"><Chips v={pc} set={setPc} ops={['20', '30', '50'].map((k) => ({ k, l: [`${k}%`, `${k}%`, `${k}%`] }))} /></Grupo>
      <Linhas l={[...(estudo ? [['Estudo já pago', '– ' + rs(estudo)] as [string, string]] : []), ['O cliente paga', rs(Math.max(0, total - estudo))], ['Sinal', rs(sinal)]]} />
    </Tela>
  );
}

function Fechar({ e, p }: { e: Estado; p: Pedido }) {
  const sug = ((p.faixa?.[0] ?? 0) + (p.faixa?.[1] ?? 0)) / 2;
  const [v, setV] = useState(String((p.total ?? sug) + (p.estudo ?? 0)));
  const val = numero(v);
  const antes = sugerir(e, p).faixa;
  const [fim, setFim] = useState(false);
  if (fim || p.status === 'encerrado') return (
    <Tela tag="Guardado" titulo="O site aprendeu." texto="Este trabalho agora entra na conta das próximas sugestões." pe={<><Bt onClick={() => ir('/precos')}>Ver meus preços</Bt><Bt fraco onClick={() => ir('/')}>Ver outros pedidos</Bt></>}>
      <Feito />
      <Linhas l={[['Valor fechado', rs(p.final ?? val)], ['Um pedido igual hoje', faixaTxt(antes)]]} />
    </Tela>
  );
  return (
    <Tela tag="Trabalho encerrado" titulo="Quanto ficou no final?" texto="Leva um toque. A próxima faixa já sai com esta experiência." pe={<Bt off={!val} onClick={() => { aprender(p, val, 'final'); mudarPedido(p.id, { status: 'encerrado', final: val }); setFim(true); }}>Guardar e fechar</Bt>}>
      {p.faixa && <Linhas l={[['Faixa enviada', faixaTxt(p.faixa)]]} />}
      <Campo nome="Valor fechado"><input inputMode="numeric" value={rs(val)} onChange={(x) => setV(x.target.value)} /></Campo>
    </Tela>
  );
}

function Precos({ e }: { e: Estado }) {
  const [novo, setNovo] = useState(false);
  const [t, setT] = useState({ nome: '', tipo: 'musical' as Trabalho['tipo'], dias: '5', idiomas: '2', valor: '' });
  const grupos = TIPOS.filter((x) => x.k !== 'outro').map((x) => ({ x, l: e.trabalhos.filter((y) => y.tipo === x.k) }));
  const base = (tipo: Tipo) => sugerir(e, { ...exemplo('musical'), tipo, dias: 5, cidade: 'São Paulo', horas: 'h6', idiomas: ['pt', 'en'], id: '', criado: 0, mexeu: 0, lang: 'PT', status: 'novo' }).base;
  if (novo) return (
    <Tela tag="Histórico" titulo="Conte um trabalho antigo." texto="Na versão final, você manda foto, PDF ou planilha e o site lê. Aqui, preencha à mão." pe={<>
      <Bt off={!numero(t.valor) || !numero(t.dias)} onClick={() => { mudar((s) => ({ ...s, trabalhos: [...s.trabalhos, { id: 'n' + Date.now(), nome: t.nome || 'Trabalho sem nome', tipo: t.tipo, dias: numero(t.dias), idiomas: Math.max(1, numero(t.idiomas)), horas: 'h6', viagem: false, valor: numero(t.valor), origem: 'antigo' }] })); setNovo(false); }}>Ensinar ao site</Bt><Bt fraco onClick={() => setNovo(false)}>Agora não</Bt></>}>
      <Campo nome="Nome (pode ser inventado)"><input value={t.nome} onChange={(x) => setT({ ...t, nome: x.target.value })} /></Campo>
      <Grupo nome="Tipo"><Chips ops={TIPOS.slice(0, 3)} v={[t.tipo]} set={(v) => setT({ ...t, tipo: v[0] as Trabalho['tipo'] })} /></Grupo>
      <div className="d-dois"><Campo nome="Dias"><input inputMode="numeric" value={t.dias} onChange={(x) => setT({ ...t, dias: x.target.value })} /></Campo><Campo nome="Idiomas"><input inputMode="numeric" value={t.idiomas} onChange={(x) => setT({ ...t, idiomas: x.target.value })} /></Campo></div>
      <Campo nome="Quanto você cobrou"><input inputMode="numeric" value={t.valor ? rs(numero(t.valor)) : ''} placeholder="R$ 0" onChange={(x) => setT({ ...t, valor: x.target.value })} /></Campo>
    </Tela>
  );
  return (
    <Tela tag="Minha referência" titulo="Seus preços, organizados." texto="Uso interno. O cliente nunca vê esta tela." pe={<Bt onClick={() => setNovo(true)}>Ensinar um trabalho antigo</Bt>}>
      <Caixa t="Valores inventados">São só exemplos. Os de verdade entram depois da nossa conversa.</Caixa>
      {grupos.map(({ x, l }) => (
        <section key={x.k} className="d-grupo">
          <h2><span>{x.l[0]}</span><small>{l.length} trabalhos</small></h2>
          <Linhas l={[['Base por dia', rs(base(x.k))], ...l.map((y): [string, React.ReactNode] => [y.nome + (y.origem === 'correcao' ? ' (sua correção)' : y.origem === 'final' ? ' (valor final)' : ''), `${rs(y.valor)}, ${y.dias} ${y.dias === 1 ? 'dia' : 'dias'}`])]} />
        </section>
      ))}
    </Tela>
  );
}

const Aulas = ({ e }: { e: Estado }) => (
  <Tela tag="Aulas" titulo={e.aulas.length ? 'Conversas marcadas.' : 'Nenhuma conversa marcada.'} texto={e.aulas.length ? 'Todas já pagas. Nada de aula de teste de graça.' : 'Quando um aluno marcar e pagar, a conversa aparece aqui.'} pe={<Bt fraco href="/aulas/marcar">Marcar uma como aluno</Bt>}>
    {e.aulas.map((a) => <section key={a.id} className="d-grupo"><h2><span>{a.dia}, {a.hora}</span><small>{rs(a.valor)}, pago</small></h2><Linhas l={[['Aluno', a.nome], ['Para quê', a.para], ['Nível', a.nivel], ['Data de uso', a.quando || '–'], ['Indicação', a.indicacao || '–']]} /></section>)}
  </Tela>
);

function Avisos() {
  const [s, setS] = useState<SituacaoAviso | null>(null);
  const [m, setM] = useState('');
  const [ocupado, setOcupado] = useState(false);
  useEffect(() => { situacao().then(setS).catch(() => setS('sem')); }, []);
  const simular = async () => {
    const tipos = ['musical', 'esporte', 'show'] as const;
    const id = criar({ ...exemplo(tipos[Math.floor(Math.random() * 3)]), lang: 'PT' });
    setOcupado(true);
    setM('Pronto. Bloqueie o celular agora: o aviso chega em alguns segundos.');
    const ok = await mandar(id, 6);
    setOcupado(false);
    setM(ok ? 'Aviso enviado. Toque nele para abrir o pedido.' : 'O aviso não saiu desta vez, mas o pedido está na sua lista.');
  };
  return (
    <Tela tag="Aviso no celular" titulo={s === 'ligado' ? 'Avisos ligados.' : 'Receba um aviso de verdade.'} pe={
      s === 'ligado' ? <Bt off={ocupado} onClick={simular}>Simular um pedido novo</Bt>
        : s === 'desligado' ? <Bt off={ocupado} onClick={async () => { setOcupado(true); try { setS(await ligar()); } catch { setM('Este navegador não deixou ligar os avisos.'); } setOcupado(false); }}>Ligar avisos</Bt>
          : <Bt fraco onClick={() => ir('/bloqueado')}>Ver como o aviso aparece</Bt>}>
      {s === 'instalar' && <><p className="d-sub">No iPhone, o site primeiro vira um ícone. É uma vez só:</p><ol className="d-ol"><li>No Safari, toque em <b>Compartilhar</b> (o quadrado com a seta).</li><li>Toque em <b>Adicionar à Tela de Início</b> e depois em <b>Adicionar</b>.</li><li>Abra pelo ícone verde <b>Pedidos</b> e volte a esta tela.</li></ol><p className="d-nota">Precisa do iPhone com o sistema 16.4 ou mais novo. O ícone começa com os pedidos de exemplo.</p></>}
      {s === 'desligado' && <p className="d-sub">O celular vai perguntar se pode mostrar avisos. Toque em Permitir.</p>}
      {s === 'ligado' && <p className="d-sub">Toque no botão e bloqueie a tela. Um pedido de mentira chega como aviso de verdade.</p>}
      {s === 'bloqueado' && <p className="d-sub">Os avisos deste site estão bloqueados neste aparelho. Libere nos ajustes do celular e volte aqui.</p>}
      {s === 'sem' && <p className="d-sub">Este navegador não recebe avisos. No iPhone use o Safari, e no computador use o Chrome.</p>}
      {m && <Caixa verde>{m}</Caixa>}
    </Tela>
  );
}

function Regras({ e }: { e: Estado }) {
  return (
    <Tela tag="Minhas regras" titulo="O que você aceita?" texto="O que estiver desligado recebe uma recusa educada, sem você ver.">
      <div className="d-regras">{TIPOS.map((o) => <label key={o.k}><span><b>{o.l[0]}</b><small>{o.s?.[0]}</small></span><input type="checkbox" role="switch" checked={e.aceita[o.k]} onChange={(x) => mudar((s) => ({ ...s, aceita: { ...s.aceita, [o.k]: x.target.checked } }))} /></label>)}</div>
      <div className="d-dois">
        <Campo nome="Valor do estudo"><input inputMode="numeric" value={rs(e.estudo)} onChange={(x) => mudar((s) => ({ ...s, estudo: numero(x.target.value) }))} /></Campo>
        <Campo nome="Primeira conversa"><input inputMode="numeric" value={rs(e.conversa)} onChange={(x) => mudar((s) => ({ ...s, conversa: numero(x.target.value) }))} /></Campo>
      </div>
      <p className="d-nota">Valores inventados. Você define os de verdade.</p>
      {e.conta === 'marcos' && <Caixa t="Aparelhos com acesso (só o administrador vê)">{e.aparelho ? 'iPhone do Johnny: ligado.' : 'iPhone do Johnny: acesso removido. Ele precisaria entrar de novo.'}<button type="button" className="d-exemplo" onClick={() => mudar((s) => ({ ...s, aparelho: !s.aparelho }))}>{e.aparelho ? 'Remover acesso (celular perdido)' : 'Devolver acesso'}</button></Caixa>}
      <div className="d-pe"><Bt fraco onClick={() => { mudar((s) => ({ ...s, conta: '' })); ir('/'); }}>Sair da conta</Bt><Bt fraco onClick={() => { recomecar(); ir('/'); }}>Recomeçar o teste do zero</Bt></div>
    </Tela>
  );
}

function LinkPronto() {
  const [ok, setOk] = useState(false);
  const frase = `Oi! Para eu te responder mais rápido, conta aqui o que você precisa. Leva dois minutos: ${typeof window === 'undefined' ? '' : window.location.origin}/pedir`;
  return (
    <Tela tag="Link para mandar" titulo="Alguém chamou no WhatsApp?" texto="Mande esta frase. A pessoa preenche e o pedido chega organizado." pe={<Bt onClick={async () => { try { await navigator.clipboard.writeText(frase); setOk(true); } catch { setOk(false); } }}>{ok ? 'Copiado' : 'Copiar a frase'}</Bt>}>
      <Caixa>{frase}</Caixa>
      <p className="d-nota">Nesta versão, o pedido de outra pessoa fica só no aparelho dela. Na versão final, chega a você.</p>
    </Tela>
  );
}
