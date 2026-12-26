// Professora Clara: conversa das aulas e conversa livre. Roda no Cloudflare Workers AI.
// /voz recebe um WAV curto e devolve {texto, pt}; {falar, ideia} em /clara corrige uma frase. O áudio não é guardado.
// Aulas: {aula, msgs} devolve {en, pt, fix}. Livre: {livre, nivel, corrigir, msgs}; com fim:true devolve o resumo.
// As cenas das aulas vêm de cenas.json, no próprio site, então aula nova não exige mexer aqui.
import { DurableObject } from 'cloudflare:workers';
const POR_DIA = 400; // teto de respostas por dia, somando todo mundo
const MODELO = '@cf/google/gemma-4-26b-a4b-it';
const CENAS = 'https://ingles-da-lu.onrender.com/cenas.json';
const SITE = /^https:\/\/ingles-da-lu(-[a-z0-9]+)?\.onrender\.com$/;
const TEMAS = { cotidiano: 'daily life and home routine', viagens: 'travel', musica: 'music she likes', arte: 'painting, watercolor and crafts', familia: 'family', trabalho: 'work, projects and selling handmade things', opinioes: 'simple opinions and preferences', historias: 'telling a short simple story about the past', inesperado: 'role-play of an unexpected travel problem, such as a lost bag, a wrong order or a canceled flight; you are the clerk' };
const BASE = 'You are Clara, a warm, patient English teacher for Lu, a Brazilian adult who is a beginner. Never ask for real personal data such as full name, address, documents, phone or age. Keep it friendly and suitable for everyone; if she brings up another subject, gently return to the topic. If she says she is in danger or very distressed, tell her kindly in Portuguese to talk to someone she trusts or call 188 (CVV) or 192 (SAMU) in Brazil. ';
const CERTO = 'As formas curtas (I\'m, you\'re, it\'s, what\'s) já têm o verbo e estão CERTAS: nunca as corrija. Respostas curtas como "Fine, thanks" também estão certas. Ignore maiúsculas, acentos e pontuação.';
const FIX1 = 'FIX: explicação SEMPRE em português do Brasil, só com o exemplo em inglês. Se a ÚLTIMA mensagem dela tiver erro de gramática (faltou am/are, faltou a/an, "I have 40 years" etc.), escreva neste formato: O certo é "I am from Brazil". Em inglês, o "am" não pode faltar. Se ela escreveu em português, ensine: Em inglês, você diz "...". ' + CERTO + ' Se a frase estiver certa, escreva só OK.';
const LINHAS = 'Reply with exactly three lines and nothing else:\nEN: your reply in English\nPT: natural Brazilian Portuguese translation of your reply\n';
const daAula = a => BASE + 'Role-play this scene: ' + a[0] + ' Lesson focus: ' + a[1] + '.\nRules: use only very simple American English, at most 2 short sentences, usually ending with one easy question. React to what she said and never ask again what she already told you. Stay inside the scene and the lesson focus. ' + LINHAS + FIX1;
const nivel = n => n < 6 ? 'only the most basic words and the present of to be, sentences of up to 6 words' : n < 12 ? 'very simple present tense, sentences of up to 8 words' : n < 21 ? 'simple present, can, there is, sentences of up to 10 words' : 'simple present, simple past and going to, sentences of up to 12 words';
const daLivre = (t, n, c) => BASE + 'Have a free conversation about: ' + TEMAS[t] + '.\nLevel: ' + nivel(n) + '. She must understand about 80% of it. If she seems stuck or writes in Portuguese, make it simpler and offer two options to choose from. If she does well, go a tiny step further. At most 2 short sentences, usually ending with one easy question. React to what she said and never repeat a question. ' + LINHAS + (c ? 'FIX: SEMPRE em português do Brasil, só com os exemplos em inglês. Olhe as 3 ÚLTIMAS mensagens dela e mostre apenas o erro que mais atrapalha, em 1 linha: Forma traduzida: "I have 40 years". Forma natural: "I am 40 years old". Idade usa o verbo to be. ' + CERTO + ' Se não houver erro importante, escreva: Nenhum erro importante. Muito bem!' : 'FIX: OK');
const CORRIGE = 'Você é a professora Clara. Uma brasileira iniciante FALOU uma frase em inglês e ela foi transcrita. Avalie só a GRAMÁTICA da frase transcrita, no inglês dos Estados Unidos. Aceite respostas curtas, fala informal e frases simples: se um nativo diria assim, está certa. Não corrija estilo, vocabulário, pontuação, maiúsculas nem números escritos com algarismos. A frase não precisa ser igual à ideia pedida, mas avise se disser outra coisa. ' + CERTO + ' Responda exatamente nestas quatro linhas e nada mais:\nRESULTADO: CERTA ou ERRADA\nFRASE: a frase correta em inglês, mudando o mínimo possível (igual à dela, se estiver certa)\nTRADUCAO: tradução natural da frase correta em português do Brasil\nMOTIVO: em português simples, 1 frase curta sobre o que mudou e por quê; se estiver certa, um elogio curto e específico. Se a frase veio em português, RESULTADO é ERRADA e o MOTIVO é: Você falou em português. Em inglês, fica assim.';
const RESUMO = 'Você é a professora Clara. Analise a conversa de uma aluna brasileira iniciante e responda em português do Brasil, só com os exemplos em inglês, exatamente neste formato, uma linha por item e nada mais:\nERRO: "frase errada dela" vira "frase certa": motivo curto (até 5 linhas, só erros reais de mensagens da ALUNA; se não houver, nenhuma linha ERRO)\nPALAVRA: english word | tradução (exatamente 10 linhas, palavras úteis do assunto, simples)\nESTRUTURA: English pattern + exemplo curto (exatamente 3 linhas)\nDESAFIO: um minidesafio simples para a próxima conversa (1 linha)\n' + CERTO;

export class Contador extends DurableObject {
  async mais() {
    const d = new Date().toISOString().slice(0, 10);
    let c = await this.ctx.storage.get('c');
    if (!c || c.d !== d) c = { d, n: 0 };
    if (c.n >= POR_DIA) return false;
    c.n++; await this.ctx.storage.put('c', c); return true;
  }
}
const VOZ = '@cf/openai/whisper-large-v3-turbo';
// o exemplo com erros ajuda o modelo a escrever o que ouviu, sem consertar a gramática
const FALA_ALUNA = 'Exact words of a beginner, mistakes kept: I from Italy. He have two dog. I like of tea. Yesterday I eat fish. I am cook.';
const base64 = b => { let s = ''; const u = new Uint8Array(b); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
// duas escutas: uma descobre o idioma, a outra escreve em inglês exatamente o que foi dito
const ouve = async (env, wav) => {
  const audio = base64(wav), op = { audio, task: 'transcribe', condition_on_previous_text: false };
  const [livre, en] = await Promise.all([env.AI.run(VOZ, op), env.AI.run(VOZ, { ...op, language: 'en', initial_prompt: FALA_ALUNA })]);
  const i = livre.transcription_info || {};
  return { idioma: i.language || '', certeza: +(i.language_probability || 0).toFixed(2), livre: String(livre.text || '').trim(), en: String(en.text || '').trim() };
};
const limite = e => /neuron|allocation|4006|3036|quota/i.test(String(e?.message || e));
const pede = async (env, messages, max) => {
  const r = await env.AI.run(MODELO, { messages, max_tokens: max, temperature: 0.3, chat_template_kwargs: { enable_thinking: false } });
  return String(r.response ?? r.choices?.[0]?.message?.content ?? '');
};

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '', ok = SITE.test(o);
    const h = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', vary: 'Origin' };
    if (ok) Object.assign(h, { 'access-control-allow-origin': o, 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST' });
    const R = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: h });
    if (!['/clara', '/voz'].includes(new URL(req.url).pathname)) return R({ erro: 'nada aqui' }, 404);
    if (!ok) return R({ erro: 'origem' }, 403);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (req.method !== 'POST') return R({ erro: 'metodo' }, 405);
    if (new URL(req.url).pathname === '/voz') {
      if (!(await env.RITMO.limit({ key: 'v' + (req.headers.get('cf-connecting-ip') || '?') })).success) return R({ erro: 'ritmo' }, 429);
      const wav = await req.arrayBuffer(), v = new DataView(wav);
      if (wav.byteLength < 9000 || wav.byteLength > 1000000 || v.getUint32(0) !== 0x52494646) return R({ erro: 'audio' }, 400);
      if (!(await env.CONTADOR.get(env.CONTADOR.idFromName('dia')).mais())) return R({ dia: true }, 429);
      try {
        const o = await ouve(env, wav), pt = o.idioma === 'pt' && o.certeza >= 0.93;
        return R({ texto: (pt ? o.livre : o.en).slice(0, 300), pt });
      } catch (e) { return limite(e) ? R({ dia: true }, 429) : R({ erro: 'ia' }, 502); }
    }
    if (!(await env.RITMO.limit({ key: req.headers.get('cf-connecting-ip') || '?' })).success) return R({ erro: 'ritmo' }, 429);
    let b; try { const t = await req.text(); if (t.length > 14000) throw 0; b = JSON.parse(t); } catch { return R({ erro: 'pedido' }, 400); }
    if (typeof b?.falar === 'string') {
      const f = b.falar.trim().slice(0, 300), ideia = String(b.ideia || '').slice(0, 200);
      if (!f) return R({ erro: 'pedido' }, 400);
      if (!(await env.CONTADOR.get(env.CONTADOR.idFromName('dia')).mais())) return R({ dia: true }, 429);
      try {
        const t = await pede(env, [{ role: 'system', content: CORRIGE }, { role: 'user', content: (ideia ? 'Ideia pedida: ' + ideia + '\n' : '') + 'Frase dela: ' + f }], 300);
        const g = k => (t.match(new RegExp('^\\W*' + k + ':\\**\\s*(.+)', 'm')) || [])[1]?.trim() || '';
        if (!g('RESULTADO') || !g('FRASE')) return R({ erro: 'resposta' }, 502);
        return R({ certa: /^\W*CERTA/i.test(g('RESULTADO')), frase: g('FRASE'), pt: g('TRADUCAO'), motivo: g('MOTIVO') });
      } catch (e) { return limite(e) ? R({ dia: true }, 429) : R({ erro: 'ia' }, 502); }
    }
    const m = b?.msgs, livre = typeof b?.livre === 'string' && Object.hasOwn(TEMAS, b.livre);
    if (!Array.isArray(m) || !m.length || m.length > 27 || m.some(x => typeof x?.en !== 'string' || x.en.length > 400) || (!b.fim && m.at(-1).w !== 'l')) return R({ erro: 'pedido' }, 400);
    let a;
    if (!livre) {
      if (!Number.isInteger(b.aula) || b.aula < 1 || b.aula > 24) return R({ erro: 'pedido' }, 400);
      try { a = (await (await fetch(CENAS, { cf: { cacheTtl: 300, cacheEverything: true } })).json())[b.aula]; } catch {}
      if (!a) return R({ erro: 'cena' }, 502);
    }
    if (!(await env.CONTADOR.get(env.CONTADOR.idFromName('dia')).mais())) return R({ dia: true }, 429);
    try {
      if (livre && b.fim) {
        const t = await pede(env, [{ role: 'system', content: RESUMO }, { role: 'user', content: m.map(x => (x.w === 'l' ? 'ALUNA: ' : 'CLARA: ') + x.en).join('\n') }], 900);
        const g = k => [...t.matchAll(new RegExp('^\\W*' + k + ':\\**\\s*(.+)', 'gm'))].map(x => x[1].trim());
        const palavras = g('PALAVRA').map(x => x.split('|').map(y => y.trim())).filter(x => x.length === 2 && x[0] && x[1]).slice(0, 10);
        if (!palavras.length) return R({ erro: 'resposta' }, 502);
        return R({ erros: g('ERRO').filter(x => /".+".+"/.test(x)).slice(0, 5), palavras, estruturas: g('ESTRUTURA').slice(0, 3), desafio: g('DESAFIO')[0] || 'Conte à Clara uma coisa boa do seu dia.' });
      }
      const messages = [{ role: 'system', content: livre ? daLivre(b.livre, Math.max(0, Math.min(24, b.nivel | 0)), !!b.corrigir) : daAula(a) }];
      if (!livre) messages.push({ role: 'assistant', content: 'EN: ' + a[2] });
      else if (m[0].w !== 'l') messages.push({ role: 'user', content: 'Begin.' });
      for (const x of m) messages.push({ role: x.w === 'l' ? 'user' : 'assistant', content: (x.w === 'l' ? '' : 'EN: ') + x.en });
      const t = await pede(env, messages, 400);
      const g = k => (t.match(new RegExp('^\\s*\\**' + k + ':\\**\\s*(.+)', 'm')) || [])[1]?.trim() || '';
      const en = g('EN'), fix = g('FIX');
      if (!en) return R({ erro: 'resposta' }, 502);
      return R({ en, pt: g('PT'), fix: /^ok\b.{0,3}$/i.test(fix) ? '' : fix });
    } catch (e) { return limite(e) ? R({ dia: true }, 429) : R({ erro: 'ia' }, 502); }
  }
};
