const email = 'shmilapps@gmail.com';

const copy = {
  he: {
    title: 'מדיניות פרטיות',
    intro: 'מדיניות זו מתארת כיצד ליאור שמילה, הפועל בשם ShmilApps, מטפל במידע אישי באתר shmilapps.com.',
    sections: [
      ['Google Drive ונתוני משתמש של Google', 'העוזר בוואטסאפ משתמש ב־Google Drive API בהרשאת drive.file כדי ליצור, לשמור, לעדכן, לשתף ולמחוק מסמכים שהוא יוצר לפי בקשה מפורשת של המשתמש. המסמכים נשמרים בחשבון Google Drive הפרטי של ShmilApps. המידע שמתקבל מ־Google Drive משמש את ShmilApps בלבד לניהול מסמכים אלה. המידע אינו מועבר ל־OpenAI או לספקי AI אחרים ואינו משמש לאימון מודלי AI. מסמכים משותפים עם נמענים רק לפי בקשה מפורשת של המשתמש.'],
      ['פניות ויצירת קשר', 'אנו משתמשים בפרטי הקשר ובתוכן שאתם מוסרים כדי להשיב לפניות ולטפל בבקשות. טופס הפנייה באמצעות WhatsApp מכין הודעה מהפרטים שהזנתם ופותח אותה ב־WhatsApp. פניות בדוא״ל והודעות הזמנה מטופלות באמצעות Google Gmail. מסירת המידע היא לבחירתכם. אם לא תמסרו את הפרטים הדרושים, ייתכן שלא נוכל להשיב, לטפל בהזמנה או לספק את השירות.'],
      ['העוזר באתר', 'האתר שולח ל־OpenAI את תוכן ההודעה והודעות אחרונות מהשיחה כדי ליצור תשובה. העוזר מחזיק את השיחה בזיכרון הדף ואינו כותב אותה למאגר ההזמנות. OpenAI עשויה לשמור נתונים בהתאם להגדרות השירות ולמדיניות שמירת הנתונים שלה. השימוש בעוזר הוא רשות. אנא הימנעו מהזנת מידע רגיש או פרטים אישיים שאינם דרושים לשאלה.'],
      ['הזמנות, מסמכים ותשלומים', 'לצורך טיפול בהזמנה אנו מעבדים את הפרטים שמסרתם, את פרטי ההזמנה ומסמכים שבחרתם להעלות. רשומות הזמנה וקבצים נשמרים ב־Supabase, והמסמכים נשמרים באחסון פרטי. לצורכי הגנה מפני שימוש לרעה ההזמנה משתמשת גם במזהה נגזר מכתובת ה־IP. התשלום מתבצע בדף של SUMIT, שמקבלת את הפרטים שתמסרו שם. האתר מקבל נתוני עסקה ואישור תשלום לצורך אימות והתאמת ההזמנה. Google Gmail משמש לשליחת הודעות הזמנה ומסמכי חיוב לפי הצורך.'],
      ['אחסון בדפדפן וספקים נוספים', 'העדפת השפה נשמרת באחסון המקומי בדפדפן וניתן למחוק אותה בהגדרות הדפדפן. האתר משתמש ב־Vercel לאירוח וב־Iconify לטעינת חלק מהאייקונים. בקשות לספקים אלה עשויות לכלול נתוני חיבור רגילים, כגון כתובת IP. קישורים לשירותים חיצוניים, ובהם WhatsApp ורשתות חברתיות, כפופים גם למדיניות הפרטיות של אותם שירותים. ספקים עשויים לעבד מידע מחוץ לישראל.'],
      ['שמירת מידע ומחיקה', 'משך השמירה תלוי בצורך לטפל בפנייה או בהזמנה, לתעד עסקאות, לעמוד בחובות לפי דין ולטפל במחלוקות. ניתן לבקש מחיקה בדוא״ל. אנו מטפלים בבקשות ידנית ומוחקים מידע שאפשר למחוק בכפוף לחובות השמירה החלות עלינו. קובץ שהועלה עשוי להישאר באחסון פרטי גם אם ההזמנה לא הושלמה. פקיעת קישור העלאה אינה מוחקת את הקובץ.'],
      ['זכויות ופניות בנושא פרטיות', 'אפשר לפנות אלינו כדי לבקש לעיין במידע אישי המוחזק עליכם. אם המידע אינו נכון, שלם, ברור או מעודכן, אפשר לבקש לתקן או למחוק אותו בהתאם לחוק הגנת הפרטיות. לפניות ובקשות בנושא פרטיות כתבו אלינו בדוא״ל.'],
      ['הבוט העסקי בוואטסאפ', 'אם אתם שולחים הודעה לבוט העסקי של ShmilApps בוואטסאפ, תוכן ההודעה עשוי להישלח ל־Anthropic (Claude) לצורך עיבוד ויצירת תשובה. אפשר לפנות אלינו גם בדוא״ל. אנא הימנעו משליחת מידע רגיש שאינו נדרש לטיפול בפנייה.'],
      ['אנליטיקה', 'כרגע איננו משתמשים בכלי אנליטיקה באתר. אם נוסיף כלי כזה, נעדכן את המדיניות כדי להסביר איזה מידע נאסף ולאיזו מטרה.'],
    ],
  },
  en: {
    title: 'Privacy Policy',
    intro: 'This policy explains how Lior Shmila, operating as ShmilApps, handles personal information on shmilapps.com.',
    sections: [
      ['Google Drive and Google user data', 'The WhatsApp assistant uses the Google Drive API with the drive.file scope to create, save, update, share, and delete documents it creates at the user’s explicit request. These documents are stored in the private ShmilApps Google Drive account. ShmilApps uses data obtained from Google Drive solely to manage these documents. We do not send that data to OpenAI or other AI providers or use it to train AI models. Documents are shared with recipients only at the user’s explicit request.'],
      ['Contact and inquiries', 'We use the contact details and information you provide to respond and handle your request. The WhatsApp contact form prepares a message using the details you enter and opens it in WhatsApp. Email inquiries and order notifications are handled through Google Gmail. Providing information is voluntary. If you omit details needed to handle your request, we may be unable to respond, process an order, or provide the service.'],
      ['Website assistant', 'The website sends your message and recent conversation messages to OpenAI to generate a response. The assistant holds the conversation in page memory and does not write it to the orders database. OpenAI may retain data according to its service settings and data retention policy. Using the assistant is optional. Please avoid entering sensitive information or personal details unrelated to your question.'],
      ['Orders, documents, and payments', 'To handle an order, we process the details you provide, order information, and documents you choose to upload. Order records and files are held in Supabase, with documents kept in private storage. The order flow also uses a value derived from your IP address to prevent abuse. Payments take place on a SUMIT page, which receives the information you enter there. The website receives transaction and payment confirmation data to verify and match the order. Google Gmail is used to send order notices and billing documents as needed.'],
      ['Browser storage and other providers', 'Your language preference is saved in browser local storage and can be removed through your browser settings. The website uses Vercel for hosting and Iconify to load some icons. Requests to these providers may include ordinary connection data, such as an IP address. External services, including WhatsApp and social platforms, also apply their own privacy policies. Providers may process information outside Israel.'],
      ['Retention and deletion', 'Retention depends on what is needed to handle an inquiry or order, document transactions, meet legal obligations, and address disputes. You can request deletion by email. We handle requests manually and delete information that can be removed subject to applicable retention obligations. An uploaded file may remain in private storage even if the order is not completed. Expiration of an upload link does not delete the file.'],
      ['Privacy rights and contact', 'You may contact us to request access to personal information held about you. If the information is inaccurate, incomplete, unclear, or out of date, you may request correction or deletion under Israel’s Privacy Protection Law. Please email us with privacy requests or questions.'],
      ['WhatsApp business bot', 'If you message the ShmilApps business bot on WhatsApp, the contents of your message may be sent to Anthropic (Claude) for processing and to generate a response. You can also contact us by email. Please avoid sharing sensitive information that is unnecessary for your inquiry.'],
      ['Analytics', 'We currently use no website analytics tools. If we add one, we will update this policy to explain what information is collected and why.'],
    ],
  },
};

export default function PrivacyPolicy({ language }: { language: 'he' | 'en' }) {
  const policy = copy[language];
  return (
    <article className="privacy-policy" lang={language} aria-labelledby="privacy-title">
      <h1 id="privacy-title">{policy.title}</h1>
      <p>{policy.intro}</p>
      {policy.sections.map(([title, body]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      <a href={`mailto:${email}`}><bdi>{email}</bdi></a>
    </article>
  );
}
