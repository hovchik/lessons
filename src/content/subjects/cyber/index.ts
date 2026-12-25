import { r, type RelevanceMap } from "../../relevance/types";
import type { CourseSeed } from "../../types";
import { cyberGrade5 } from "./grade-5";
import { cyberGrade8 } from "./grade-8";

export const cyber: CourseSeed[] = [cyberGrade5, cyberGrade8];
/** One line per unit. */
export const cyberRelevance: RelevanceMap = {
  5: [
    r("Your game account, chats and photos open with one password: a good one takes a minute to invent.", "Խաղիդ հաշիվը, նամակներն ու լուսանկարները բացվում են գաղտնաբառով․ լավը հորինելու համար մեկ րոպեն բավական է։", "Твой игровой аккаунт, переписку и фото открывает пароль: придумать хороший можно за минуту."),
    r("You meet strangers in almost every online game; knowing the warning signs lets you play calmly.", "Գրեթե ամեն առցանց խաղում անծանոթների ես հանդիպում․ վտանգի նշաններն իմանալով՝ հանգիստ կխաղաս։", "Почти в каждой онлайн-игре есть незнакомцы; зная тревожные знаки, играешь спокойно."),
    r("Sleep, friends and a good mood depend on when you put the phone down and whom you can tell when you feel bad.", "Քունը, ընկերներն ու լավ տրամադրությունը կախված են նրանից, թե երբ ես մի կողմ դնում հեռախոսը և ում կարող ես պատմել, երբ վատ ես զգում։", "Сон, друзья и хорошее настроение зависят от того, когда ты откладываешь телефон и кому можешь рассказать, если плохо."),
  ],
  8: [
    r("One minute of checking an address or turning on a second lock can save years of photos and messages.", "Հասցեն ստուգելու կամ երկրորդ կողպեքը միացնելու մեկ րոպեն կարող է փրկել տարիների լուսանկարներ և նամակներ։", "Минута на проверку адреса или на второй замок может спасти фотографии и переписку за годы."),
    r("Every day a feed, a video or a chatbot tells you something; you decide what deserves your trust.", "Ամեն օր հոսքը, տեսանյութը կամ չաթբոտը քեզ մի բան է ասում․ դու ես որոշում, թե ինչն է արժանի վստահության։", "Каждый день лента, видео или чат-бот что-то тебе говорят; что достойно доверия, решаешь ты."),
    r("You are an author, a reader and a classmate online: rules of respect protect you as well.", "Համացանցում դու և՛ հեղինակ ես, և՛ ընթերցող, և՛ դասընկեր․ հարգանքի կանոնները պաշտպանում են նաև քեզ։", "В сети ты и автор, и читатель, и одноклассник: правила уважения защищают и тебя."),
  ],
};
