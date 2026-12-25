import { t, type CourseSeed } from "../../types";
import { choking, cprAndAed, fractures, primarySurvey, severeBleeding } from "./grade-9-a";
import { fainting, heatAndCold, poisoning, stress } from "./grade-9-b";
import { firstAidNotes } from "./notes";

/**
 * Sources, checked 24–25 December 2026:
 * - Resuscitation Council UK, Guidelines 2025 (follow ERC 2025): adult and paediatric basic life support, first aid: resus.org.uk
 * - Russian Ministry of Health order 220n of 03.05.2024 (in force from 1 September 2024)
 * - British Red Cross: poisoning, broken bone; St John Ambulance: fainting
 * - NHS: heat exhaustion and heatstroke, seizures, carbon monoxide poisoning: nhs.uk
 * - CDC, frostbite (no rubbing, no heating pads, comfortably warm water): cdc.gov
 * - WHO, rabies fact sheet; WHO, Psychological first aid: guide for field workers (2011): who.int
 * - Rescue Service of Armenia, "Snakes around us": rescue.mia.gov.am
 * Not agreed between sources, so the lessons send the pupil to the dispatcher: bandaging a snake bite
 * (Armenian rescue service: yes, RCUK: no) and causing vomiting (order 220n: yes, British Red Cross: no).
 */
export const firstAidGrade9: CourseSeed = {
  subject: "first-aid",
  grade: 9,
  title: t("First aid when life is at risk", "Առաջին օգնություն, երբ կյանքը վտանգված է", "Первая помощь при угрозе жизни"),
  description: t(
    "Experimental course. The primary survey, CPR and the defibrillator, choking, severe bleeding, fractures, heat and cold, poisoning, fainting and support after an accident. It follows European guidelines and does not replace a course with an instructor.",
    "Փորձնական դասընթաց։ Առաջնային զննում, սրտի մերսում և դեֆիբրիլյատոր, խեղդում, ուժեղ արյունահոսություն, կոտրվածք, շոգ և ցուրտ, թունավորում, ուշագնացություն և աջակցություն դեպքից հետո։ Հետևում է եվրոպական ուղեցույցներին և չի փոխարինում հրահանգչի հետ դասընթացին։",
    "Экспериментальный курс. Первичный осмотр, СЛР и дефибриллятор, удушье, сильное кровотечение, переломы, жара и холод, отравления, обморок и поддержка после происшествия. Следует европейским рекомендациям и не заменяет занятий с инструктором.",
  ),
  curriculumNotes: firstAidNotes,
  hoursPerWeek: { armenia: null, russia: null },
  units: [
    {
      title: t("Is the person conscious and breathing?", "Մարդը գիտակի՞ց է, շնչո՞ւմ է", "В сознании ли человек, дышит ли он?"),
      summary: t("A fixed order of examination, chest compressions and the defibrillator.", "Զննման հաստատուն հերթականություն, կրծքավանդակի սեղմումներ և դեֆիբրիլյատոր։", "Постоянный порядок осмотра, нажатия на грудную клетку и дефибриллятор."),
      lessons: [primarySurvey, cprAndAed],
    },
    {
      title: t("Choking and injuries", "Խեղդում և վնասվածքներ", "Удушье и травмы"),
      summary: t("Clear an airway, stop severe bleeding, keep a broken bone still.", "Բացել շնչուղին, կանգնեցնել ուժեղ արյունահոսությունը, անշարժ պահել կոտրված ոսկորը։", "Освободить дыхательные пути, остановить сильное кровотечение, не двигать сломанную кость."),
      lessons: [choking, severeBleeding, fractures],
    },
    {
      title: t("Sudden illness and what comes after", "Հանկարծակի վատացում և դրանից հետո", "Когда внезапно стало плохо и что потом"),
      summary: t("Heat and cold, poisons, fainting and seizures, and support after a frightening event.", "Շոգ և ցուրտ, թույներ, ուշագնացություն և ցնցումներ, աջակցություն սարսափելի դեպքից հետո։", "Жара и холод, яды, обморок и судороги, поддержка после страшного события."),
      lessons: [heatAndCold, poisoning, fainting, stress],
    },
  ],
};
