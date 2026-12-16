/**
 * Sequência estilo Duolingo — só localStorage (estudo.v1.*).
 * Sessão conta se: trecho lido/ouvido até o fim, ou revisão do dia feita.
 */

import { loadJson, saveJson, storageKeys, getDueReviewCards } from './storage'

export type StreakState = {
  /** Datas YYYY-MM-DD com sessão válida */
  studyDates: string[]
  /** Congelamentos usados: chave semana ISO → true */
  freezesUsedByWeek: Record<string, boolean>
  /** Congelamentos disponíveis (máx. 1 por semana ao ganhar) */
  freezeAvailable: boolean
  /** Semana ISO em que o freeze disponível foi ganho */
  freezeEarnedWeek: string | null
  lastNagKey: string | null
}

const STREAK_KEY = storageKeys.streak

function todayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10)
}

function addDays(iso: string, n: number): string {
  const d = new Date(iso + 'T12:00:00')
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

/** Semana ISO aproximada: ano-Wxx a partir de segunda */
export function weekKey(d = new Date()): string {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const day = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + 4 - day)
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1))
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, '0')}`
}

export function getStreakState(): StreakState {
  return loadJson<StreakState>(STREAK_KEY, {
    studyDates: [],
    freezesUsedByWeek: {},
    freezeAvailable: false,
    freezeEarnedWeek: null,
    lastNagKey: null,
  })
}

function saveStreak(s: StreakState): void {
  saveJson(STREAK_KEY, s)
}

/** Marca sessão válida hoje (leitura completa, áudio completo ou revisão zerada do dia). */
export function recordStudySession(now = new Date()): StreakState {
  const s = getStreakState()
  const today = todayKey(now)
  const wk = weekKey(now)
  if (!s.studyDates.includes(today)) {
    s.studyDates.push(today)
    s.studyDates.sort()
    // Ganha 1 congelamento por semana estudando (se ainda não tem nesta semana)
    if (!s.freezeAvailable || s.freezeEarnedWeek !== wk) {
      if (!s.freezesUsedByWeek[wk] || s.freezeEarnedWeek !== wk) {
        s.freezeAvailable = true
        s.freezeEarnedWeek = wk
      }
    }
  }
  saveStreak(s)
  return s
}

export type StreakView = {
  current: number
  freezeAvailable: boolean
  freezeUsedThisWeek: boolean
  missedYesterdayCoveredByFreeze: boolean
  daysIdle: number
  studiedToday: boolean
}

export function computeStreak(now = new Date()): StreakView {
  const s = getStreakState()
  const today = todayKey(now)
  const wk = weekKey(now)
  const set = new Set(s.studyDates)
  const studiedToday = set.has(today)

  let current = 0
  let cursor = studiedToday ? today : addDays(today, -1)
  let missedYesterdayCoveredByFreeze = false

  // Se ontem faltou e há freeze disponível nesta semana, consome ao calcular
  if (!studiedToday && !set.has(addDays(today, -1))) {
    // sem estudo ontem nem hoje — daysIdle calculado abaixo
  } else if (!set.has(addDays(today, -1)) && studiedToday) {
    // estudou hoje mas não ontem: tenta freeze
    if (s.freezeAvailable && !s.freezesUsedByWeek[wk]) {
      s.freezesUsedByWeek[wk] = true
      s.freezeAvailable = false
      saveStreak(s)
      missedYesterdayCoveredByFreeze = true
      set.add(addDays(today, -1))
    }
  } else if (!studiedToday && set.has(addDays(today, -2)) && !set.has(addDays(today, -1))) {
    // hoje ainda não estudou; ontem faltou; anteontem ok — freeze cobre ontem se disponível
    if (s.freezeAvailable && !s.freezesUsedByWeek[wk]) {
      s.freezesUsedByWeek[wk] = true
      s.freezeAvailable = false
      saveStreak(s)
      missedYesterdayCoveredByFreeze = true
      set.add(addDays(today, -1))
    }
  }

  while (set.has(cursor)) {
    current++
    cursor = addDays(cursor, -1)
  }

  let daysIdle = 0
  let idleCursor = today
  while (!set.has(idleCursor) && daysIdle < 365) {
    daysIdle++
    idleCursor = addDays(idleCursor, -1)
    if (set.has(idleCursor)) break
  }
  if (set.has(today)) daysIdle = 0
  else if (!set.has(addDays(today, -1)) && daysIdle === 0) daysIdle = 1

  // recalcular idle com mais precisão
  if (!studiedToday) {
    daysIdle = 0
    let c = today
    for (;;) {
      if (set.has(c)) break
      daysIdle++
      c = addDays(c, -1)
      if (daysIdle > 400) break
    }
  }

  return {
    current,
    freezeAvailable: getStreakState().freezeAvailable,
    freezeUsedThisWeek: !!getStreakState().freezesUsedByWeek[wk],
    missedYesterdayCoveredByFreeze,
    daysIdle,
    studiedToday,
  }
}

const NAG_POOL: { minIdle: number; maxIdle: number; lines: string[] }[] = [
  {
    minIdle: 1,
    maxIdle: 1,
    lines: [
      'Epicteto já perguntaria: isto estava sob o teu controle — e tu deixaste escapar. Uma sessão curta ainda salva o dia.',
      'Sêneca conta o tempo que escorre. Ontem escorreu. Hoje ainda é teu, se quiseres.',
      'Marco Aurélio acordava pronto para o indelicado. Tu acordaste e… fechaste o app? Abre o trecho.',
    ],
  },
  {
    minIdle: 2,
    maxIdle: 3,
    lines: [
      'Dois ou três dias sem a trilha. Cícero diria que a amizade consigo mesmo também exige presença. Volta.',
      'A chama pisca. Platão não escreveu a Apologia para ficar sem leitura. Dez minutos bastam para recomeçar.',
      'Aristóteles: o hábito faz o carácter. O hábito de não abrir o app também. Quebra-o hoje.',
    ],
  },
  {
    minIdle: 4,
    maxIdle: 7,
    lines: [
      'Uma semana quase vazia. Epicuro não adiaria a saúde da alma “para depois”. O depois é agora.',
      'Lucrécio lembra que o medo alonga a noite. A dívida de leitura também. Zera um pedaço hoje.',
      'Sêneca: a vida não é breve — nós a dissipamos. Esta semana dissipaste estudo. Recolhe uma hora.',
    ],
  },
  {
    minIdle: 8,
    maxIdle: 999,
    lines: [
      'A sequência caiu no esquecimento. Os autores da trilha continuam no aparelho; tu é que sumiste. Um trecho devolve a chama.',
      'Há dias demais sem sessão. Nem congelamento cobre isto. Abre Hoje, ouve ou lê até o fim — e recomeça a conta.',
      'Se Sócrates te encontrasse assim, perguntaria se a vida examinada inclui “depois eu vejo”. Vê agora.',
    ],
  },
]

export function pickNagMessage(opts: {
  daysIdle: number
  dueReviews: number
  studiedToday: boolean
  authorsHint?: string
}): string | null {
  if (opts.studiedToday && opts.dueReviews === 0) return null
  const s = getStreakState()
  const today = todayKey()
  const pool =
    NAG_POOL.find((p) => opts.daysIdle >= p.minIdle && opts.daysIdle <= p.maxIdle) ??
    NAG_POOL[NAG_POOL.length - 1]

  let line =
    pool.lines[Math.abs(hash(`${today}-${opts.daysIdle}-${opts.dueReviews}`)) % pool.lines.length]

  if (opts.dueReviews > 0) {
    const debtLines = [
      `Tens ${opts.dueReviews} revisão(ões) vencida(s) — dívida visível até zerar. Os cartões não se revisam sozinhos.`,
      `${opts.dueReviews} na fila de revisão. Epicteto cuidaria do que depende de ti: abrir Revisão.`,
      `Dívida de revisão: ${opts.dueReviews}. Sem drama de servidor — só tu e o caderno.`,
    ]
    if (opts.studiedToday) {
      line = debtLines[hash(today + 'due') % debtLines.length]
    } else {
      line = `${line} E ainda: ${opts.dueReviews} revisão(ões) em atraso.`
    }
  }

  if (opts.authorsHint) {
    line = line.replace(/\.$/, '') + ` (${opts.authorsHint})`
  }

  // evitar repetir a mesma chave no mesmo dia
  const nagKey = `${today}:${hash(line)}`
  if (s.lastNagKey === nagKey) {
    line = pool.lines[(hash(line) + 1) % pool.lines.length]
  }
  s.lastNagKey = nagKey
  saveStreak(s)
  return line
}

function hash(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0
  return Math.abs(h)
}

export function exportStudyRemindersIcs(opts: {
  morningHour: number
  morningMinute: number
  eveningHour: number
  eveningMinute: number
}): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  const now = new Date()
  const stamp =
    now.getUTCFullYear() +
    pad(now.getUTCMonth() + 1) +
    pad(now.getUTCDate()) +
    'T' +
    pad(now.getUTCHours()) +
    pad(now.getUTCMinutes()) +
    pad(now.getUTCSeconds()) +
    'Z'

  function dailyEvent(summary: string, hour: number, minute: number, uid: string): string {
    const start =
      now.getFullYear() +
      pad(now.getMonth() + 1) +
      pad(now.getDate()) +
      'T' +
      pad(hour) +
      pad(minute) +
      '00'
    const endH = minute + 30 >= 60 ? hour + 1 : hour
    const endM = (minute + 30) % 60
    const end =
      now.getFullYear() +
      pad(now.getMonth() + 1) +
      pad(now.getDate()) +
      'T' +
      pad(endH) +
      pad(endM) +
      '00'
    return [
      'BEGIN:VEVENT',
      `UID:${uid}@estudo-filosofia.local`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `RRULE:FREQ=DAILY`,
      `SUMMARY:${summary}`,
      'DESCRIPTION:Lembrete local do app KindleFilosofico (PWA). Sem push remoto.',
      'END:VEVENT',
    ].join('\r\n')
  }

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KindleFilosofico//Lembretes//PT',
    'CALSCALE:GREGORIAN',
    dailyEvent(
      'KindleFilosofico — ouvir o trecho',
      opts.morningHour,
      opts.morningMinute,
      'estudo-manha',
    ),
    dailyEvent(
      'KindleFilosofico — ler e revisar',
      opts.eveningHour,
      opts.eveningMinute,
      'estudo-noite',
    ),
    'END:VCALENDAR',
  ].join('\r\n')
}

/** Hook de conclusão: revisão do dia zerada conta como sessão. */
export function maybeRecordReviewCleared(previousDue: number, nowDue: number): void {
  if (previousDue > 0 && nowDue === 0) {
    recordStudySession()
  }
}

export function dueReviewDebt(): number {
  return getDueReviewCards().length
}
