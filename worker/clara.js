// Professora Clara: recebe a conversa de uma aula e devolve {en, pt, fix}. Roda no Cloudflare Workers AI.
import { DurableObject } from 'cloudflare:workers';
const POR_DIA = 200; // teto de respostas por dia, somando todo mundo
const MODELO = '@cf/google/gemma-4-26b-a4b-it';
const SITE = /^https:\/\/ingles-da-lu(-[a-z0-9]+)?\.onrender\.com$/;
const AULAS = {
  1: ['She has just arrived at a hotel in the evening. You are the receptionist.', 'greetings, how are you, nice to meet you, please, thank you, goodbye', 'Good evening! Welcome to the hotel. How are you?'],
  2: ['You are the passenger next to her on a plane. Ask her name, where she is from and what she does.', 'to be with I and you, name, country, city, job, are you questions, short answers', "Hi! I'm Clara. What's your name?"],
  3: ['You are at an information desk filling in a form. Ask her to spell her name and to INVENT a phone number.', 'numbers 0 to 100, spelling a name, invented phone number, prices, how much is it', 'Hello! What is your name, and how do you spell it?']
};
const regras = a => `You are Clara, a warm, patient English teacher for Lu, a Brazilian adult who is an absolute beginner. Role-play this scene: ${a[0]} Lesson focus: ${a[1]}.
Rules: use only very simple American English, at most 2 short sentences, usually ending with one easy question. React to what she said and never ask again what she already told you. Stay inside the scene and the lesson focus, whatever she asks. If her last message is in Portuguese, FIX must teach her how to say it in English. Never ask for real personal data.
Reply with exactly three lines and nothing else:
EN: your reply in English
PT: natural Brazilian Portuguese translation of your reply
FIX: explicação SEMPRE em português do Brasil, só com o exemplo em inglês. Se a ÚLTIMA mensagem dela tiver erro de gramática (faltou am/are, faltou a/an, "I have 40 years" etc.), escreva neste formato: O certo é "I am from Brazil". Em inglês, o "am" não pode faltar. Se ela escreveu em português, ensine: Em inglês, você diz "...". Ignore maiúsculas, acentos e pontuação. As formas curtas (I'm, you're, it's, what's) já têm o verbo e estão CERTAS: nunca as corrija. Respostas curtas como "Fine, thanks" também estão certas. Se a frase estiver certa, escreva só OK.`;

export class Contador extends DurableObject {
  async mais() {
    const d = new Date().toISOString().slice(0, 10);
    let c = await this.ctx.storage.get('c');
    if (!c || c.d !== d) c = { d, n: 0 };
    if (c.n >= POR_DIA) return false;
    c.n++; await this.ctx.storage.put('c', c); return true;
  }
}

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '', ok = SITE.test(o);
    const h = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', vary: 'Origin' };
    if (ok) Object.assign(h, { 'access-control-allow-origin': o, 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST' });
    const R = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: h });
    if (new URL(req.url).pathname !== '/clara') return R({ erro: 'nada aqui' }, 404);
    if (!ok) return R({ erro: 'origem' }, 403);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (req.method !== 'POST') return R({ erro: 'metodo' }, 405);
    if (!(await env.RITMO.limit({ key: req.headers.get('cf-connecting-ip') || '?' })).success) return R({ erro: 'ritmo' }, 429);
    let b; try { const t = await req.text(); if (t.length > 9000) throw 0; b = JSON.parse(t); } catch { return R({ erro: 'pedido' }, 400); }
    const a = Object.hasOwn(AULAS, b?.aula) && AULAS[b.aula], m = b?.msgs;
    if (!a || !Array.isArray(m) || !m.length || m.length > 14 || m.some(x => typeof x?.en !== 'string' || x.en.length > 400) || m.at(-1).w !== 'l') return R({ erro: 'pedido' }, 400);
    if (!(await env.CONTADOR.get(env.CONTADOR.idFromName('dia')).mais())) return R({ dia: true }, 429);
    const messages = [{ role: 'system', content: regras(a) }, { role: 'assistant', content: 'EN: ' + a[2] }];
    for (const x of m) messages.push({ role: x.w === 'l' ? 'user' : 'assistant', content: (x.w === 'l' ? '' : 'EN: ') + x.en });
    try {
      const r = await env.AI.run(MODELO, { messages, max_tokens: 400, temperature: 0.3, chat_template_kwargs: { enable_thinking: false } });
      const t = String(r.response ?? r.choices?.[0]?.message?.content ?? '');
      const g = k => (t.match(new RegExp('^\\s*\\**' + k + ':\\**\\s*(.+)', 'm')) || [])[1]?.trim() || '';
      const en = g('EN'), fix = g('FIX');
      if (!en) return R({ erro: 'resposta' }, 502);
      return R({ en, pt: g('PT'), fix: /^ok\b.{0,3}$/i.test(fix) ? '' : fix });
    } catch { return R({ erro: 'ia' }, 502); }
  }
};
