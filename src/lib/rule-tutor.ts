import { lessonPassages, lookBack, lookTokens, type LookQuestion } from "./lesson-look";
import { answerText, normalizeAnswer, parseNumber, type Key, type QuizResponse, type Shown } from "./questions";
import { blockText, sayMath } from "./speech";
import { leaks, secrets, type TutorLevel, type TutorMode } from "./tutor";
import { hyOrdinal, type Locale } from "./utils";

/**
 * The tutor without AI: hints and explanations put together from the lesson
 * text and the kind of mistake. Used when there is no Claude key, and when
 * Claude fails or its limit is reached (src/server/tutor.ts).
 *
 * A level 1 hint is a sentence of the lesson that helps but does not hold the
 * answer. Level 2 is a bigger step that depends on the question kind. Pure.
 */

type Q = { shown: Shown<string>; key: Key<string> };

export type RuleAsk = Q & {
  mode: TutorMode;
  level: TutorLevel;
  locale: string;
  /** The question's place in its quiz: with it, the option ruled out is the one the quiz crosses out. */
  index: number;
  response: QuizResponse | null;
  /** Which gaps, places or pairs are right (partsRight). */
  parts: boolean[];
  explanation: string | null;
  /** The lesson Markdown and the question in the lesson's own language (some lessons exist only in Armenian). */
  lesson: (Q & { text: string }) | null;
};

const closed = (s: string) => /[.!?։…]["»”)]*$/.test(s);
const guillemets = (s: string) => `«${s.replace(/«/g, "„").replace(/»/g, "“")}»`;

/** `q` quotes, `end` adds a full stop where there is none. */
type Words = {
  q: (s: string) => string;
  end: (s: string) => string;
  lesson: (s: string) => string;
  reread: string;
  steps: string;
  notThis: (o: string) => string;
  picked: (o: string, s: string) => string;
  compare: string;
  missing: string;
  sign: string;
  ten: string;
  unit: (u: string) => string;
  close: string;
  smaller: string;
  bigger: string;
  gap: (n: number) => string;
  letters: (first: string, n: number) => string;
  length: (n: number) => string;
  first: (x: string) => string;
  upTo: (x: string) => string;
  pair: (a: string, b: string) => string;
  pairRight: (a: string, b: string) => string;
  right: (x: string) => string;
  about: (o: string, s: string) => string;
};

const en: Words = {
  q: (s) => `“${s}”`,
  end: (s) => (closed(s) ? s : `${s}.`),
  lesson: (s) => `The lesson says: ${s}`,
  reread: "Read the question again slowly and find its key words in the lesson. What exactly does it ask for?",
  steps: "Take small steps: what do you know, what is asked, and which rule from the lesson connects them?",
  notThis: (o) => `${o} does not fit either.`,
  picked: (o, s) => `You picked ${o}. The lesson says: ${s} Does that fit the question?`,
  compare: "Put each option that is left into the question and check it against the lesson.",
  missing: "Which option belongs in place of the dots?",
  sign: "The number itself is right. Check the sign: plus or minus?",
  ten: "The digits are right, but the decimal point or the number of zeros is not. Check the units and the place of the point.",
  unit: (u) => `It looks as if your number is in other units. The answer must be in ${u}, so convert the units first.`,
  close: "You are very close. Check the last step and the rounding.",
  smaller: "The right number is smaller than yours. Make a rough estimate, then check each step.",
  bigger: "The right number is bigger than yours. Make a rough estimate, then check each step.",
  gap: (n) => `Gap ${n}: `,
  letters: (f, n) => `the answer starts with ${f} and has ${n} letters.`,
  length: (n) => `the answer has ${n} ${n === 1 ? "letter" : "letters"}.`,
  first: (x) => `${x} comes first. Now decide what comes right after it.`,
  upTo: (x) => `The beginning is right, up to and including ${x}. Look again at what comes next.`,
  pair: (a, b) => `${a} goes with ${b}. Now look again at the other pairs.`,
  pairRight: (a, b) => `${a} and ${b} are a right pair. Look for the mistake in the others.`,
  right: (x) => `The right answer: ${x}`,
  about: (o, s) => `About your answer, ${o}, the lesson says: ${s}`,
};

const ru: Words = {
  q: guillemets,
  end: en.end,
  lesson: (s) => `В уроке сказано: ${s}`,
  reread: "Медленно перечитай вопрос и найди его главные слова в уроке. Что именно нужно узнать?",
  steps: "Иди маленькими шагами: что известно, что нужно найти и какое правило из урока их связывает?",
  notThis: (o) => `Вариант ${o} тоже не подходит.`,
  picked: (o, s) => `Твой выбор: ${o}. В уроке сказано: ${s} Подходит ли это к вопросу?`,
  compare: "Подставь в вопрос каждый оставшийся вариант и сверь его с уроком.",
  missing: "Какой вариант стоит на месте точек?",
  sign: "Само число верное. Проверь знак: плюс или минус?",
  ten: "Цифры верные, но запятая не на месте или нулей не столько. Проверь единицы измерения и место запятой.",
  unit: (u) => `Похоже, твоё число получилось в других единицах. Нужные единицы: ${u}. Сначала сделай перевод.`,
  close: "Ты совсем близко. Проверь последний шаг и округление.",
  smaller: "Верное число меньше твоего. Прикинь ответ на глаз, а потом проверь каждый шаг.",
  bigger: "Верное число больше твоего. Прикинь ответ на глаз, а потом проверь каждый шаг.",
  gap: (n) => `Пропуск ${n}: `,
  letters: (f, n) => `ответ начинается на ${f}, букв в нём: ${n}.`,
  length: (n) => `число букв в ответе: ${n}.`,
  first: (x) => `Первым идёт ${x}. Теперь подумай, что идёт сразу за ним.`,
  upTo: (x) => `Начало верное, до ${x} включительно. Подумай ещё раз, что идёт дальше.`,
  pair: (a, b) => `${a} и ${b} — это пара. Теперь ещё раз посмотри на остальные.`,
  pairRight: (a, b) => `Пара ${a} и ${b} верная. Ищи ошибку в остальных.`,
  right: (x) => `Верный ответ: ${x}`,
  about: (o, s) => `О твоём ответе ${o} в уроке сказано: ${s}`,
};

const hy: Words = {
  q: guillemets,
  end: (s) => (closed(s) ? s : `${s}։`),
  lesson: (s) => `Դասում ասվում է՝ ${s}`,
  reread: "Դանդաղ նորից կարդա հարցը և դրա գլխավոր բառերը գտիր դասում։ Կոնկրետ ի՞նչ է պետք իմանալ։",
  steps: "Առաջ գնա փոքր քայլերով․ ի՞նչ է հայտնի, ի՞նչ է պետք գտնել, և դասի ո՞ր կանոնն է դրանք կապում։",
  notThis: (o) => `${o} տարբերակը նույնպես չի համապատասխանում։`,
  picked: (o, s) => `Դու ընտրել ես ${o} տարբերակը։ Դասում ասվում է՝ ${s} Սա համապատասխանո՞ւմ է հարցին։`,
  compare: "Մնացած տարբերակները հերթով տեղադրիր հարցի մեջ և համեմատիր դասի հետ։",
  missing: "Ո՞ր տարբերակը պետք է լինի կետերի տեղում։",
  sign: "Թիվն ինքնին ճիշտ է։ Ստուգիր նշանը․ պլյո՞ւս է, թե՞ մինուս։",
  ten: "Թվանշանները ճիշտ են, բայց սխալ է ստորակետի տեղը կամ զրոների քանակը։ Ստուգիր չափման միավորները և ստորակետի տեղը։",
  unit: (u) => `Կարծես թիվդ այլ միավորներով է ստացվել։ Պահանջվող միավորն է՝ ${u}։ Նախ միավորները փոխարկիր։`,
  close: "Շատ մոտ ես։ Ստուգիր վերջին քայլը և կլորացումը։",
  smaller: "Ճիշտ թիվը քո գրածից փոքր է։ Նախ մոտավոր հաշվիր, հետո ստուգիր ամեն քայլը։",
  bigger: "Ճիշտ թիվը քո գրածից մեծ է։ Նախ մոտավոր հաշվիր, հետո ստուգիր ամեն քայլը։",
  gap: (n) => `${hyOrdinal(n)} բաց տեղը․ `,
  letters: (f, n) => `պատասխանը սկսվում է ${f} տառով և ունի ${n} տառ։`,
  length: (n) => `պատասխանն ունի ${n} տառ։`,
  first: (x) => `Առաջինը սա է՝ ${x}։ Հիմա մտածիր, թե ինչն է գալիս անմիջապես դրանից հետո։`,
  upTo: (x) => `Սկիզբը ճիշտ է մինչև այստեղ՝ ${x}։ Նորից մտածիր, թե ինչն է գալիս հետո։`,
  pair: (a, b) => `${a} և ${b} զույգ են կազմում։ Հիմա նորից նայիր մյուս զույգերին։`,
  pairRight: (a, b) => `${a} և ${b} զույգը ճիշտ է։ Սխալը փնտրիր մյուսներում։`,
  right: (x) => `Ճիշտ պատասխանը՝ ${x}`,
  about: (o, s) => `Քո ընտրած ${o} պատասխանի մասին դասում ասվում է՝ ${s}`,
};

const WORDS: Record<Locale, Words> = { en, ru, hy };

/* ------------------------------------------------------- lesson sentences */

/** The lesson's whole sentences as plain text; ones with formulas that need drawing are left out. */
export function lessonSentences(markdown: string): string[] {
  const out = new Set<string>();
  for (const p of lessonPassages(markdown)) {
    if (p.markdown.includes("\n")) continue; // a table row means little without its table
    const plain = p.markdown
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\$\$?([^$]+)\$\$?/g, (_, tex: string) => sayMath(tex, "\u0000"))
      .replace(/<\/?[a-z][^>]*>/gi, "")
      .replace(/[*_`]/g, "")
      // 1 000 is one number, so an answer of 1000 is recognised in it.
      .replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, "$1");
    for (const s of blockText(plain).split(/(?<=[.!?։…]["»”)]*)\s+(?=[\p{Lu}\d«“"(])/u))
      if (s.length >= 25 && s.length <= 260 && /^[\p{Lu}\d«“"(]/u.test(s) && !/[\u0000?՞$\\|]|[:;,՝`]$/.test(s)) out.add(s);
  }
  return [...out];
}

/** Small numbers in words, by stem: "a square has four sides" answers "how many?" as plainly as a 4. */
const NUMBER_WORDS = [
  "zero|нол|нул|զրո",
  "one|один|одна|одно|մեկ",
  "two|два|две|двух|двум|երկու",
  "three|три|трёх|трех|трём|երեք",
  "four|четыр|չորս",
  "five|пять|пяти|հինգ",
  "six|шест|վեց",
  "seven|семь|семи|յոթ",
  "eight|восем|восьм|ութ",
  "nine|девят|ինն|ինը",
  "ten|десят|տաս",
  "eleven|одиннадцат|տասնմեկ",
  "twelve|двенадцат|տասներկու",
];

const words = (s: string) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u055B-\u055E]/g, "")
    .replace(/ё/g, "е")
    .match(/[\p{L}\p{N}]+/gu) ?? [];

/**
 * Stricter than `leaks`: also catches another ending of the answer, half of the words
 * that set it apart from the rest of the question, very short answers and numbers in words.
 */
function tells(text: string, secret: string, common: Set<string>): boolean {
  if (leaks(text, [secret]) || leaks(text.replace(/(\d),(?=\d{3}(?!\d))/g, "$1"), [secret])) return true;
  const own = words(secret);
  if (!own.length) return text.includes(secret.trim());
  if (` ${words(text).join(" ")} `.includes(` ${own.join(" ")} `)) return true;
  const inWords = NUMBER_WORDS[Number(secret)];
  if (inWords && words(text).some((w) => inWords.split("|").some((n) => w.startsWith(n.replace(/ё/g, "е"))))) return true;
  const marks = [...new Set(lookTokens(secret))].filter((t) => !common.has(t));
  const has = new Set(lookTokens(text));
  return marks.length > 0 && marks.filter((t) => has.has(t)).length * 2 >= marks.length;
}

const plainPrompt = (s: Shown<string>) => `${s.prompt} ${s.kind === "gap" ? s.text : ""}`;

const wrongOptions = ({ shown, key }: Q) => (shown.kind === "choice" && key.kind === "choice" ? shown.options.filter((_, i) => i !== key.answer) : []);

function givesAway(text: string, { shown, key }: Q): boolean {
  const known = lookTokens(plainPrompt(shown));
  if (shown.kind === "order") return shown.items.filter((x) => tells(text, x, new Set(known))).length >= 2;
  if (shown.kind === "match" && key.kind === "match") return shown.left.some((l, i) => tells(text, l, new Set()) && tells(text, shown.right[key.answer[i]], new Set(known)));
  const common = new Set([...known, ...wrongOptions({ shown, key }).flatMap(lookTokens)]);
  return secrets(shown, key).some((s) => tells(text, s, common));
}

/** The sentence that fits the question best. Without the answer's words to go by, only a strong match will do, as in lookBack. */
function best(sentences: string[], q: LookQuestion): string | null {
  const hit = lookBack(sentences.join("\n\n"), [q])[0];
  return hit && (q.right.length > 0 || hit.score >= 4) ? hit.markdown : null;
}

/** The sentence that teaches the answer. */
const taughtBy = (all: string[], q: Q, locale: string) => best(all, { prompt: plainPrompt(q.shown), right: [answerText(q.shown, q.key, locale)], wrong: wrongOptions(q) });

/** The sentence with the words of the answer left out, or null when it holds no clear answer, needs several gaps (hard to read) or still tells. */
function withBlanks(sentence: string, q: Q): string | null {
  if (!givesAway(sentence, q)) return null;
  const known = new Set(lookTokens(plainPrompt(q.shown)));
  const answer = secrets(q.shown, q.key).join(" ");
  const marks = new Set([...words(answer), ...lookTokens(answer)].filter((t) => !known.has(t)));
  const out = sentence.replace(/[\p{L}\p{N}]+/gu, (x) => ([...words(x), ...lookTokens(x)].some((t) => marks.has(t)) ? "…" : x)).replace(/…(?:[\s-]*…)+/g, "…");
  return out.split("…").length === 2 && lookTokens(out).length >= 4 && !givesAway(out, q) ? out : null;
}

/* ------------------------------------------------------------- the mistake */

type Slip = "sign" | "ten" | "unit" | "close" | "smaller" | "bigger";

/** What is wrong with a number, from how it compares with the right one. */
export function numberSlip(x: number, answer: number, hasUnit: boolean): Slip | null {
  if (!Number.isFinite(x) || x === answer) return null;
  const like = (a: number, b: number) => Math.abs(a - b) <= 0.002 * Math.abs(b);
  if (x !== 0 && answer !== 0) {
    if (like(x, -answer)) return "sign";
    const ratio = Math.max(x / answer, answer / x);
    const power = Math.round(Math.log10(ratio));
    if (ratio > 0 && power >= 1 && like(ratio, 10 ** power)) return "ten";
    if (hasUnit && [3.6, 60, 3600].some((r) => like(ratio, r))) return "unit";
    if (Math.abs(x - answer) <= 0.05 * Math.abs(answer)) return "close";
  }
  return x > answer ? "smaller" : "bigger";
}

const slipText = (w: Words, slip: Slip, unit: string | undefined) => (slip === "unit" ? w.unit(unit ?? "") : w[slip]);

function bigStep(a: RuleAsk, w: Words, clue: string | null, more: string | null): string | null {
  const { shown, key, response: r } = a;
  if (shown.kind === "number" && key.kind === "number") {
    const slip = typeof r === "string" ? numberSlip(parseNumber(r), key.answer, !!shown.unit) : null;
    return slip && slipText(w, slip, shown.unit);
  }
  if (shown.kind === "gap" && key.kind === "gap") {
    const i = Math.max(0, a.parts.indexOf(false));
    const word = key.accepted[i]?.split("|")[0].trim() ?? "";
    const typed = Array.isArray(r) ? parseNumber(String(r[i] ?? "")) : NaN;
    const slip = Number.isFinite(parseNumber(word)) ? numberSlip(typed, parseNumber(word), false) : null;
    // «ու» is one letter of the Armenian alphabet written with two signs.
    const letters: string[] = word.match(/ու|\p{L}/giu) ?? [];
    const text = slip ? slipText(w, slip, undefined) : !letters.length ? null : letters.length < 3 ? w.length(letters.length) : w.letters(w.q(letters[0]), letters.length);
    if (!text) return null;
    return shown.gaps > 1 ? w.gap(i + 1) + text : text[0].toUpperCase() + text.slice(1);
  }
  if (shown.kind === "order" && key.kind === "order") {
    if (shown.items.length < 3) return null;
    const wrong = a.parts.indexOf(false);
    return wrong > 0 ? w.upTo(w.q(shown.items[key.answer[wrong - 1]])) : w.first(w.q(shown.items[key.answer[0]]));
  }
  if (shown.kind === "match" && key.kind === "match") {
    const pair = (i: number) => [w.q(shown.left[i]), w.q(shown.right[key.answer[i]])] as const;
    const wrong = shown.left.map((_, i) => i).filter((i) => !a.parts[i]);
    // With two pairs wrong, giving one would give both.
    if (wrong.length > 2) return w.pair(...pair(wrong[0]));
    const right = a.parts.indexOf(true);
    return right >= 0 ? w.pairRight(...pair(right)) : null;
  }
  if (shown.kind === "choice" && key.kind === "choice") {
    const others = shown.options.map((_, i) => i).filter((i) => i !== key.answer && i !== r);
    // The option crossedOut() in quiz.tsx crosses out. With three options, ruling one out would leave only the answer.
    const out = shown.options.length >= 4 && typeof r === "number" ? w.notThis(w.q(shown.options[others[(a.index + r) % others.length]])) : null;
    return [out, clue ?? more ?? w.compare].filter(Boolean).join(" ");
  }
  return null;
}

/** The hint or explanation, as one short piece of plain text. */
export function ruleTutor(a: RuleAsk): string {
  const w = WORDS[a.locale as Locale] ?? en;
  const say = (s: string) => w.end(w.q(s));
  const { shown, response: r } = a;
  const src = a.lesson;
  const all = src ? lessonSentences(src.text) : [];
  const safe = src && a.mode === "hint" ? all.filter((s) => !givesAway(s, src)) : all;

  // What the lesson says about the option the pupil picked.
  const picked = shown.kind === "choice" && typeof r === "number" ? shown.options[r] : undefined;
  const pickedSrc = src?.shown.kind === "choice" && typeof r === "number" ? src.shown.options[r] : undefined;
  const about = pickedSrc && words(pickedSrc).join("").length > 3 && !Number.isFinite(parseNumber(pickedSrc)) ? (safe.find((s) => leaks(s, [pickedSrc])) ?? null) : null;

  if (a.mode === "why") {
    const right = w.end(w.right(answerText(shown, a.key, a.locale)));
    const slip = shown.kind === "number" && a.key.kind === "number" && typeof r === "string" ? numberSlip(parseNumber(r), a.key.answer, !!shown.unit) : null;
    const reason = a.explanation?.trim() || null;
    const taught = reason || !src ? null : taughtBy(all, src, a.locale);
    return [
      right,
      slip && slip !== "smaller" && slip !== "bigger" ? slipText(w, slip, shown.kind === "number" ? shown.unit : undefined) : null,
      reason ?? (taught ? w.lesson(say(taught)) : null),
      about && about !== taught && picked && normalizeAnswer(picked) ? w.about(w.q(picked), say(about)) : null,
    ].filter(Boolean).join(" ");
  }

  const ask = src ? { prompt: plainPrompt(src.shown), right: [], wrong: [] } : null;
  const one = ask ? best(safe, ask) : null;
  if (a.level === 1) return one ? w.lesson(say(one)) : w.reread;
  const two = ask && one ? best(safe.filter((s) => s !== one), ask) : null;
  const taught = src?.shown.kind === "choice" ? taughtBy(all, src, a.locale) : null;
  const blanks = taught && withBlanks(taught, src!);
  const clue = blanks ? `${w.lesson(say(blanks))} ${w.missing}` : about && about !== one && picked ? w.picked(w.q(picked), say(about)) : null;
  const step = bigStep(a, w, clue, two ? w.lesson(say(two)) : null);
  // A wrong option can hold the right one in it ("strong acid" and "acid"); then nothing is quoted.
  return step && !(shown.kind === "choice" && leaks(step, secrets(shown, a.key))) ? step : w.steps;
}
