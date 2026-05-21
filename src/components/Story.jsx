import { useTranslation } from 'react-i18next'

const stories = {
  en: {
    label: 'My story',
    title: 'I did not choose software because it looked easy. I chose it because I like turning chaos into something people can use.',
    intro: 'This is the part behind the CV: the doubts, the first systems, the practical problems, and the moment I understood that code is only powerful when it changes someone else s day.',
    signature: 'Baylassen, in motion',
    scenes: [
      {
        place: 'Gafsa',
        line: 'The beginning was quiet.',
        text: 'A city, a school notebook, science classes, and a curiosity that kept asking what happens behind the screen.',
      },
      {
        place: 'Hammam Sousse',
        line: 'Then curiosity became discipline.',
        text: 'At ESSTHS I learned that software is not magic. It is logic, patience, mistakes, corrections, and small wins that slowly become confidence.',
      },
      {
        place: 'First internships',
        line: 'The screen met real people.',
        text: 'At Tac Tic and CPG, the problems were not abstract anymore: complaints to track, HR files to organize, exports that had to work, users waiting for clarity.',
      },
      {
        place: 'Esprit',
        line: 'I started thinking like an architect.',
        text: 'Not just pages. Not just APIs. Whole systems: how data moves, how teams maintain it, how a product survives after the first demo.',
      },
      {
        place: 'RedBoost',
        line: 'Everything connected.',
        text: 'Entrepreneurs, coaches, investors, sessions, messages, deployment, adoption. RedBoost became the proof that I can build something with a heartbeat.',
      },
      {
        place: 'Tunisie SMS',
        line: 'Then quality became a daily responsibility.',
        text: 'Today I test platform features and SMS APIs, write clearer technical documentation, and support clients when something needs to be understood, validated, or fixed.',
      },
    ],
  },
  fr: {
    label: 'Mon histoire',
    title: 'Je n ai pas choisi le logiciel parce que c etait facile. Je l ai choisi parce que j aime transformer le chaos en quelque chose d utile.',
    intro: 'C est la partie derriere le CV: les doutes, les premiers systemes, les problemes concrets, et le moment ou j ai compris que le code devient puissant quand il change la journee de quelqu un.',
    signature: 'Baylassen, en mouvement',
    scenes: [
      {
        place: 'Gafsa',
        line: 'Le debut etait discret.',
        text: 'Une ville, un cahier, des cours de sciences, et une curiosite qui voulait comprendre ce qui se passe derriere l ecran.',
      },
      {
        place: 'Hammam Sousse',
        line: 'Puis la curiosite est devenue discipline.',
        text: 'A ESSTHS, j ai appris que le logiciel n est pas magique. C est de la logique, de la patience, des erreurs, des corrections, et des petites victoires.',
      },
      {
        place: 'Premiers stages',
        line: 'L ecran a rencontre de vraies personnes.',
        text: 'Chez Tac Tic et CPG, les problemes n etaient plus abstraits: reclamations, dossiers RH, exports, filtres, utilisateurs qui attendent une solution claire.',
      },
      {
        place: 'Esprit',
        line: 'J ai commence a penser comme une architecte.',
        text: 'Pas seulement des pages. Pas seulement des APIs. Des systemes entiers: donnees, maintenance, livraison, et impact apres la demo.',
      },
      {
        place: 'RedBoost',
        line: 'Tout s est connecte.',
        text: 'Entrepreneurs, coachs, investisseurs, sessions, messages, deploiement, adoption. RedBoost est devenu la preuve que je peux construire un produit vivant.',
      },
      {
        place: 'Tunisie SMS',
        line: 'Puis la qualite est devenue mon travail quotidien.',
        text: 'Aujourd hui, je teste les fonctionnalites de la plateforme et les APIs SMS, je redige une documentation technique plus claire, et j accompagne les clients quand il faut comprendre, valider ou corriger un probleme.',
      },
    ],
  },
  ar: {
    label: 'قصتي',
    title: 'لم أختر البرمجة لأنها سهلة. اخترتها لأنني أحب تحويل الفوضى إلى شيء واضح يستعمله الناس.',
    intro: 'هذا هو الجزء الموجود خلف السيرة الذاتية: الشك، البدايات، المشاكل الحقيقية، واللحظة التي فهمت فيها أن الكود يصبح قويا عندما يغير يوم شخص ما.',
    signature: 'Baylassen، في حركة',
    scenes: [
      {
        place: 'قفصة',
        line: 'البداية كانت هادئة.',
        text: 'مدينة، دفتر، دروس علوم، وفضول يريد أن يفهم ماذا يحدث خلف الشاشة.',
      },
      {
        place: 'حمام سوسة',
        line: 'ثم تحول الفضول إلى انضباط.',
        text: 'في ESSTHS تعلمت أن البرمجيات ليست سحرا. هي منطق وصبر وأخطاء وتصحيح وانتصارات صغيرة.',
      },
      {
        place: 'التدريبات الأولى',
        line: 'الشاشة قابلت أشخاصا حقيقيين.',
        text: 'في Tac Tic و CPG لم تعد المشاكل مجرد تمارين: شكاوى، ملفات موارد بشرية، تصدير، فلاتر، ومستخدمون ينتظرون الوضوح.',
      },
      {
        place: 'Esprit',
        line: 'بدأت أفكر كمهندسة برمجيات.',
        text: 'ليس فقط صفحات أو APIs. بل أنظمة كاملة: بيانات، صيانة، تسليم، وأثر بعد العرض الأول.',
      },
      {
        place: 'RedBoost',
        line: 'كل شيء اتصل ببعضه.',
        text: 'رواد أعمال، مدربون، مستثمرون، جلسات، رسائل، نشر واعتماد. RedBoost كان الدليل أنني أستطيع بناء منتج له روح.',
      },
      {
        place: 'Tunisie SMS',
        line: 'ثم أصبحت الجودة مسؤولية يومية.',
        text: 'اليوم أختبر خصائص المنصة وواجهات SMS API، وأكتب توثيقا تقنيا أوضح، وأساند العملاء عندما يحتاجون إلى فهم المشكلة أو التحقق منها أو حلها.',
      },
    ],
  },
}

export default function Story() {
  const { i18n } = useTranslation()
  const lang = i18n.language in stories ? i18n.language : 'en'
  const story = stories[lang]

  return (
    <section id="story" className="story-section">
      <div className="story-intro story-intro-art">
        <p className="section-label">{story.label}</p>
        <h2 className="section-title story-title">{story.title}</h2>
        <p>{story.intro}</p>
      </div>

      <div className="story-cinema">
        <div className="story-signature">
          <span>{story.signature}</span>
        </div>

        {story.scenes.map((scene, index) => (
          <article className="story-scene" key={scene.line}>
            <div className="scene-index">{String(index + 1).padStart(2, '0')}</div>
            <div className="scene-copy">
              <span>{scene.place}</span>
              <h3>{scene.line}</h3>
              <p>{scene.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
