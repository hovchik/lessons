import type { I18nText } from "./types";

const t = (en: string, hy: string, ru: string): I18nText => ({ en, hy, ru });

/**
 * The parts of a pupil's character. A part with `points` opens once the pupil has earned that many
 * in all; points are never spent. `value` is a colour, or the emoji the character holds.
 */
export type Part = { id: string; name: I18nText; points?: number; value?: string };

export const SLOTS = ["skin", "hair", "hairColor", "outfit", "color", "hat", "extra", "scene"] as const;
export type Slot = (typeof SLOTS)[number];
export type Look = Record<Slot, string>;

export const CHARACTER: Record<Slot, Part[]> = {
  skin: [
    { id: "s1", name: t("Tone 1", "Երանգ 1", "Тон 1"), value: "#fbe0cf" },
    { id: "s2", name: t("Tone 2", "Երանգ 2", "Тон 2"), value: "#f2c7a5" },
    { id: "s3", name: t("Tone 3", "Երանգ 3", "Тон 3"), value: "#dda77b" },
    { id: "s4", name: t("Tone 4", "Երանգ 4", "Тон 4"), value: "#b97f55" },
    { id: "s5", name: t("Tone 5", "Երանգ 5", "Тон 5"), value: "#8c5a3a" },
    { id: "s6", name: t("Tone 6", "Երանգ 6", "Тон 6"), value: "#5f3b27" },
  ],
  hair: [
    { id: "short", name: t("Short", "Կարճ", "Короткие") },
    { id: "curly", name: t("Curly", "Գանգուր", "Кудри") },
    { id: "bob", name: t("Bob", "Մինչև ուսերը", "Каре") },
    { id: "long", name: t("Long", "Երկար", "Длинные") },
    { id: "braids", name: t("Two braids", "Երկու հյուս", "Две косы") },
    { id: "bun", name: t("Bun", "Կապած վերևում", "Пучок") },
    { id: "bald", name: t("No hair", "Առանց մազերի", "Без волос") },
    { id: "mohawk", name: t("Mohawk", "Իրոկեզ", "Ирокез"), points: 120 },
  ],
  hairColor: [
    { id: "black", name: t("Black", "Սև", "Чёрный"), value: "#231c1a" },
    { id: "brown", name: t("Brown", "Շագանակագույն", "Каштановый"), value: "#5b3a24" },
    { id: "red", name: t("Red", "Շիկակարմիր", "Рыжий"), value: "#b1521f" },
    { id: "blond", name: t("Blond", "Շիկահեր", "Светлый"), value: "#e2b659" },
    { id: "blue", name: t("Blue", "Կապույտ", "Синий"), value: "#2f7fe0", points: 60 },
    { id: "pink", name: t("Pink", "Վարդագույն", "Розовый"), value: "#ec5fa4", points: 60 },
    { id: "green", name: t("Green", "Կանաչ", "Зелёный"), value: "#23a566", points: 150 },
  ],
  outfit: [
    { id: "tee", name: t("T-shirt", "Շապիկ", "Футболка") },
    { id: "hoodie", name: t("Hoodie", "Կապյուշոնով սվիտեր", "Худи") },
    { id: "stripes", name: t("Striped jumper", "Գծավոր սվիտեր", "Полосатый свитер"), points: 25 },
    { id: "jacket", name: t("School jacket", "Դպրոցական պիջակ", "Школьный пиджак"), points: 80 },
    { id: "lab", name: t("Lab coat", "Լաբորատոր խալաթ", "Лабораторный халат"), points: 200 },
    { id: "taraz", name: t("Taraz, folk dress", "Տարազ", "Тараз, народный костюм"), points: 400 },
    { id: "armour", name: t("Knight's armour", "Ասպետի զրահ", "Рыцарские доспехи"), points: 700 },
    { id: "space", name: t("Space suit", "Տիեզերական սկաֆանդր", "Скафандр"), points: 1200 },
  ],
  color: [
    { id: "indigo", name: t("Indigo", "Մուգ կապույտ", "Индиго"), value: "#4f46e5" },
    { id: "red", name: t("Red", "Կարմիր", "Красный"), value: "#d43c3c" },
    { id: "green", name: t("Green", "Կանաչ", "Зелёный"), value: "#1f9254" },
    { id: "apricot", name: t("Apricot", "Ծիրանագույն", "Абрикосовый"), value: "#f2994a" },
    { id: "violet", name: t("Violet", "Մանուշակագույն", "Фиолетовый"), value: "#8b3fd1", points: 40 },
    { id: "gold", name: t("Gold", "Ոսկեգույն", "Золотой"), value: "#d9a514", points: 300 },
  ],
  hat: [
    { id: "none", name: t("Nothing", "Ոչինչ", "Ничего") },
    { id: "cap", name: t("Cap", "Գլխարկ", "Кепка"), points: 40 },
    { id: "beanie", name: t("Woolly hat", "Բրդյա գլխարկ", "Вязаная шапка"), points: 100 },
    { id: "headphones", name: t("Headphones", "Ականջակալներ", "Наушники"), points: 250 },
    { id: "graduate", name: t("Graduation cap", "Շրջանավարտի գլխարկ", "Шапка выпускника"), points: 500 },
    { id: "crown", name: t("Crown", "Թագ", "Корона"), points: 900 },
  ],
  extra: [
    { id: "none", name: t("Nothing", "Ոչինչ", "Ничего") },
    { id: "glasses", name: t("Glasses", "Ակնոց", "Очки") },
    { id: "book", name: t("Book", "Գիրք", "Книга"), value: "📖", points: 50 },
    { id: "ball", name: t("Football", "Ֆուտբոլի գնդակ", "Мяч"), value: "⚽", points: 120 },
    { id: "flask", name: t("Flask", "Փորձանոթ", "Колба"), value: "🧪", points: 220 },
    { id: "violin", name: t("Violin", "Ջութակ", "Скрипка"), value: "🎻", points: 350 },
    { id: "telescope", name: t("Telescope", "Աստղադիտակ", "Телескоп"), value: "🔭", points: 600 },
    { id: "robot", name: t("Robot", "Ռոբոտ", "Робот"), value: "🤖", points: 1500 },
  ],
  scene: [
    { id: "sky", name: t("Sky", "Երկինք", "Небо") },
    { id: "board", name: t("Blackboard", "Գրատախտակ", "Школьная доска"), points: 30 },
    { id: "ararat", name: t("Ararat", "Արարատ", "Арарат"), points: 180 },
    { id: "sevan", name: t("Lake Sevan", "Սևան", "Севан"), points: 320 },
    { id: "space", name: t("Space", "Տիեզերք", "Космос"), points: 1000 },
  ],
};

export const partOf = (slot: Slot, id: string): Part | undefined => CHARACTER[slot].find((p) => p.id === id);
export const DEFAULT_LOOK = Object.fromEntries(SLOTS.map((s) => [s, CHARACTER[s][0].id])) as Look;

/** Why a look can't be saved: a part that doesn't exist, or one not opened yet (what is already worn stays). */
export function lookProblem(look: Look, points: number, worn?: Look | null): "invalid" | "locked" | null {
  const parts = SLOTS.map((s) => ({ slot: s, part: partOf(s, look[s]) }));
  if (parts.some((p) => !p.part)) return "invalid";
  return parts.some(({ slot, part }) => (part!.points ?? 0) > points && worn?.[slot] !== part!.id) ? "locked" : null;
}
