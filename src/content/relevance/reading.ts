import { r, type RelevanceMap } from "./types";

/** Every grade has the same four shelves, so the same four lines. */
const shelves = [
  r("Tales show in a few pages what courage, kindness and cunning lead to, and films and games still borrow from them.", "Հեքիաթները մի քանի էջում ցույց են տալիս, թե ուր են տանում քաջությունը, բարությունն ու խորամանկությունը, և ֆիլմերն ու խաղերը մինչև այսօր դրանցից են սնվում։", "Сказки на нескольких страницах показывают, к чему ведут смелость, доброта и хитрость, и фильмы с играми до сих пор берут из них сюжеты."),
  r("A good story lets you live through someone else's day, and that is how you learn to understand people.", "Լավ պատմվածքը թույլ է տալիս ապրել ուրիշի օրը, և այդպես ես սովորում հասկանալ մարդկանց։", "Хороший рассказ позволяет прожить чужой день, и так учишься понимать людей."),
  r("Poems train your ear and memory and give you words for feelings that are hard to name.", "Բանաստեղծությունները մարզում են լսողությունն ու հիշողությունը և բառեր են տալիս դժվար արտահայտվող զգացումներին։", "Стихи тренируют слух и память и дают слова для чувств, которые трудно назвать."),
  r("Essays show how to build a thought and defend it: you need that in every exam, letter and argument.", "Էսսեները ցույց են տալիս, թե ինչպես կառուցել միտքը և պաշտպանել այն․ դա պետք է ամեն քննության, նամակի և վեճի մեջ։", "Эссе показывают, как построить мысль и отстоять её: это нужно на экзамене, в письме и в споре."),
];
export const readingRelevance: RelevanceMap = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [i + 1, shelves]));
