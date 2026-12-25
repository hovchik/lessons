import { r, type RelevanceMap } from "../../relevance/types";
import type { CourseSeed } from "../../types";
import { roadGrade10 } from "./grade-10";
import { roadGrade11 } from "./grade-11";
import { roadGrade4 } from "./grade-4";
import { roadGrade7 } from "./grade-7";

export const road: CourseSeed[] = [roadGrade4, roadGrade7, roadGrade10, roadGrade11];

/** One line per unit. */
export const roadRelevance: RelevanceMap = {
  4: [
    r("You walk to school, to the shop and to friends: the same few habits keep you safe every time.", "Քայլում ես դպրոց, խանութ, ընկերների մոտ․ նույն մի քանի սովորությունն ամեն անգամ քեզ պաշտպանում է։", "Ты ходишь в школу, в магазин, к друзьям: одни и те же привычки берегут тебя каждый раз."),
    r("A driver can only stop for someone they see in time, and you decide how visible you are.", "Վարորդը կանգնում է միայն նրա համար, ում ժամանակին է տեսնում, իսկ որքան նկատելի լինելը դու ես որոշում։", "Водитель остановится только перед тем, кого вовремя увидел, а насколько ты заметен, решаешь ты."),
    r("A buckled belt and a calm call to 112 are things you can do yourself today.", "Ամրակապված գոտին և 112 համարով հանգիստ զանգն այն են, ինչ կարող ես անել ինքդ՝ հենց այսօր։", "Пристёгнутый ремень и спокойный звонок в 112 тебе под силу уже сегодня."),
  ],
  7: [
    r("Your bicycle takes you further than your feet, and a minute of checking brings you back.", "Հեծանիվը քեզ ավելի հեռու է տանում, քան ոտքերդ, իսկ մեկ րոպեի ստուգումը հետ է բերում տուն։", "Велосипед увозит дальше, чем ноги, а минута проверки возвращает домой."),
    r("Many dangerous moments happen at junctions and in bad light, so this is where a plan pays off.", "Վտանգավոր շատ պահեր լինում են խաչմերուկներում և մթության մեջ, ուստի հենց այստեղ է պետք նախապես մտածված քայլ։", "Много опасных моментов бывает на перекрёстках и в темноте, поэтому именно здесь нужен план."),
    r("Scooter rules changed for 2027: know them before your friends do, and keep yourself and walkers safe.", "Սկուտերների կանոնները փոխվել են 2027 թվականի համար․ իմացի՛ր դրանք ընկերներիցդ շուտ և պաշտպանի՛ր քեզ ու հետիոտներին։", "К 2027 году правила для самокатов изменились: узнай их раньше друзей и береги себя и пешеходов."),
  ],
  10: [
    r("Signs are the first language every driver reads, in any country with the same shapes and colours.", "Նշանները յուրաքանչյուր վարորդի առաջին լեզուն են․ նույն ձևերն ու գույները կհանդիպես շատ երկրներում։", "Знаки — первый язык любого водителя: те же формы и цвета встретятся тебе во многих странах."),
    r("Even as a passenger you can now read what the light and the officer say, and warn the driver in time.", "Նույնիսկ որպես ուղևոր արդեն կարող ես կարդալ լուսացույցի ու կարգավորողի լեզուն և ժամանակին զգուշացնել վարորդին։", "Даже пассажиром ты теперь читаешь язык светофора и регулировщика и можешь вовремя предупредить водителя."),
    r("Right of way is logic applied in two seconds: practise it on paper now, and it will be ready at the wheel.", "Անցման հերթականությունը երկու վայրկյանում կիրառվող տրամաբանություն է․ վարժվի՛ր թղթի վրա, և ղեկին այն պատրաստ կլինի։", "Очерёдность проезда — это логика за две секунды: потренируйся на бумаге, и за рулём она будет готова."),
  ],
  11: [
    r("Stopping distance is school physics that saves lives: double the speed, four times the braking.", "Կանգառի ճանապարհը կյանք փրկող դպրոցական ֆիզիկա է․ արագությունը կրկնապատկվում է, արգելակման ճանապարհը՝ քառապատկվում։", "Остановочный путь — школьная физика, которая спасает жизни: скорость вдвое больше, торможение вчетверо длиннее."),
    r("Night, ice and mountain bends are part of ordinary trips here, for drivers and for their passengers.", "Գիշերը, սառույցն ու լեռնային շրջադարձերը մեր սովորական ուղևորությունների մասն են՝ և՛ վարորդի, և՛ ուղևորի համար։", "Ночь, лёд и горные повороты — часть обычных поездок и для водителей, и для пассажиров."),
    r("Soon you may sit the theory test; already today you may have to help after an accident or refuse a dangerous ride.", "Շուտով գուցե հանձնես տեսական քննությունը, իսկ արդեն այսօր կարող է պետք լինել օգնել պատահարից հետո կամ մերժել վտանգավոր ուղևորությունը։", "Скоро тебе, возможно, сдавать теорию, а уже сегодня может понадобиться помочь после аварии или отказаться от опасной поездки."),
  ],
};
