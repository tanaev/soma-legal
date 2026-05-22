// Soma — Privacy Policy content (12 locales)
// Each locale: eyebrow, title, lede, effective, updated, version, tldr[], sections[{n,id,h,body}], contact{}

window.LEGAL_CONTENT = window.LEGAL_CONTENT || {};
window.LEGAL_CONTENT.privacy = {};

/* ────────────────────────────────────────────────────────────────────────
   English
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy.en = {
  eyebrow: "Privacy",
  title: "Your measurements are yours.",
  lede: "Soma is built around one simple promise: the numbers you write down stay on your iPhone. This page explains exactly what we process, what we never see, and what you can do about any of it.",
  effective: "May 22, 2026",
  updated: "May 22, 2026",
  version: "1.0",
  tldr: [
    "Your measurements live on your iPhone. We don't have a copy.",
    "Apple Health sync is optional and you can revoke it any time in iOS Settings.",
    "Subscriptions are billed by Apple. We never see your card.",
    "No advertising. No data sold. No third-party analytics on by default.",
    "Export everything as CSV/PDF, or delete it all in two taps."
  ],
  sections: [
    { n: 1, id: "who", h: "Who we are",
      body: `<p>Soma is operated by <strong>Pavlo Tanaiev</strong>, an independent developer (no company entity) — referred to in this policy as “we”, “us”, or “Soma”. We are the data controller for any personal data processed in connection with the Soma iOS app (the “App”) and the Soma+ subscription (the “Service”).</p>
<p class="muted">If you need a postal address for a formal request, see the Contact section at the bottom of this page.</p>` },

    { n: 2, id: "scope", h: "What this policy covers",
      body: `<p>This Privacy Policy describes how the App and Service process personal data. It does not apply to anything outside the App — including third-party fitness trackers, web pages we don't operate, or your conversations with a doctor or coach.</p>
<p>By installing or using the App you confirm you've read this policy. If you don't agree, you can delete the App and your data — see <a href="#s-rights">Your rights</a> for how to wipe everything first.</p>` },

    { n: 3, id: "data", h: "What data we process",
      body: `<h3>3.1 Data you give us directly</h3>
<ul>
  <li><strong>Profile.</strong> Sex assigned at birth (used only to pick the anatomical illustration and the BMR formula), date of birth, height, units (kg/lb, cm/in).</li>
  <li><strong>Body measurements.</strong> Weight, waist, hips, chest, biceps, thigh, calf, neck, body fat percentage — each timestamped and stored on your device.</li>
  <li><strong>Goals.</strong> Target weight, target date, optional notes.</li>
  <li><strong>Reminders.</strong> The time of day and weekly recap day you choose for notifications.</li>
  <li><strong>Account credentials.</strong> Only if you choose to create an account — an email address and a password hash (we never store plaintext passwords). An account is <em>optional</em>; the App works fully without one.</li>
</ul>
<h3>3.2 Data from Apple Health (optional)</h3>
<p>If you grant permission, we read from and write to Apple Health on your device for the data types listed below. Apple Health stays on your iPhone — we don't proxy it through our servers.</p>
<ul>
  <li>Height (read)</li>
  <li>Body Mass / Weight (read &amp; write)</li>
  <li>Body Fat Percentage (read &amp; write)</li>
  <li>Lean Body Mass, Waist Circumference (read, where available)</li>
</ul>
<p>You can revoke any of these at any moment in <em>iOS Settings → Privacy &amp; Security → Health → Soma</em>.</p>
<h3>3.3 Data from Apple In-App Purchase</h3>
<p>When you subscribe to Soma+, Apple sends us a signed receipt confirming your subscription status, a transaction identifier, the original purchase date, and renewal status. <strong>We never receive your card number, billing address, or any payment details</strong> — Apple handles all of that.</p>
<h3>3.4 Diagnostic data (off by default for personalised, anonymous for crash)</h3>
<ul>
  <li><strong>Crash reports.</strong> When the App crashes, we receive a stack trace, iOS version, and device model. No personal data is attached.</li>
  <li><strong>Anonymous product events.</strong> Aggregate counts like “Quick Add opened” — only if you opt in under <em>Profile → Privacy → Help improve Soma</em>. Off by default.</li>
</ul>` },

    { n: 4, id: "why", h: "Why we process it (and on what legal basis)",
      body: `<table>
  <thead><tr><th>Purpose</th><th>Legal basis (EU/UK GDPR)</th></tr></thead>
  <tbody>
    <tr><td>Run the App on your device (show your charts, compute trends, fire reminders)</td><td>Performance of a contract — Art. 6(1)(b)</td></tr>
    <tr><td>Process your Soma+ subscription</td><td>Performance of a contract — Art. 6(1)(b)</td></tr>
    <tr><td>Read/write Apple Health data</td><td>Your explicit consent — Art. 9(2)(a), revocable any time</td></tr>
    <tr><td>Receive crash reports</td><td>Legitimate interest in keeping the App working — Art. 6(1)(f)</td></tr>
    <tr><td>Anonymous product analytics (when you opt in)</td><td>Your consent — Art. 6(1)(a)</td></tr>
    <tr><td>Respond to your legal requests</td><td>Legal obligation — Art. 6(1)(c)</td></tr>
  </tbody>
</table>
<p>Body measurements and Apple Health data are <strong>health-related</strong> data under Art. 9 GDPR. We only process them where you've given explicit consent or where strictly necessary to provide a feature you asked for.</p>` },

    { n: 5, id: "where", h: "Where your data lives",
      body: `<p>By default, everything stays on your iPhone in an encrypted Core Data store. Data leaves the device only in the specific cases below.</p>
<ul>
  <li><strong>iCloud sync (optional).</strong> If you turn it on, iOS syncs your local store through your private iCloud account. Apple is the processor; the data is encrypted in transit and at rest in iCloud. We have no access.</li>
  <li><strong>Apple Health (optional).</strong> Data flows between the App and Apple Health <em>on your device only</em>. It never reaches our servers.</li>
  <li><strong>CSV / PDF export.</strong> The file is created on your device. What you do with it is up to you.</li>
  <li><strong>Subscription receipts.</strong> Validated against Apple's servers; we store an anonymous record (user ID, product ID, status, expiry) on our backend in Frankfurt, Germany.</li>
  <li><strong>Account (optional).</strong> If you create one, the email address and password hash live on the same EU backend. Measurements are not sent there.</li>
</ul>` },

    { n: 6, id: "share", h: "Who we share with",
      body: `<p>We don't sell or rent data. We never have, and we won't. The only parties involved are:</p>
<table>
  <thead><tr><th>Party</th><th>What they get and why</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>In-App Purchase receipts (subscription billing). Apple Health if you enable it. App distribution.</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>Hosting our backend in Frankfurt, Germany — anonymous receipt records and (if you created one) your account email.</td></tr>
    <tr><td>Sentry GmbH</td><td>Crash diagnostics — anonymous stack traces only.</td></tr>
    <tr><td>Authorities</td><td>Only when compelled by a valid legal order from a competent court or regulator.</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "How long we keep things",
      body: `<ul>
  <li><strong>On-device data.</strong> Stays as long as the App is installed. You can wipe it from <em>Profile → Privacy → Delete all data</em>.</li>
  <li><strong>Account.</strong> Until you delete it. After deletion, your record is removed from active systems within 7 days and from backups within 30 days.</li>
  <li><strong>Subscription records.</strong> Kept for the duration of the subscription plus the period required by tax law in the seller-of-record's jurisdiction (typically up to 10 years for invoice records — these are anonymous to us).</li>
  <li><strong>Crash logs.</strong> 90 days, then deleted.</li>
</ul>` },

    { n: 8, id: "rights", h: "Your rights",
      body: `<p>Wherever you live, you have meaningful control of your data. If you're in the EU, UK, EEA, Switzerland, Brazil (LGPD), Japan (APPI), South Korea (PIPA), Turkey (KVKK), or California (CCPA/CPRA), the following are explicit legal rights — and we treat everyone the same regardless of where you are.</p>
<ul>
  <li><strong>Access</strong> — get a copy of the personal data we hold about you.</li>
  <li><strong>Rectify</strong> — correct anything that is wrong.</li>
  <li><strong>Erase</strong> — delete it. The fastest way is <em>Profile → Privacy → Delete all data</em> in the App.</li>
  <li><strong>Restrict / object</strong> — limit certain processing, or object to processing based on legitimate interest.</li>
  <li><strong>Portability</strong> — receive your data in a machine-readable format (CSV export does this directly in the App).</li>
  <li><strong>Withdraw consent</strong> — at any time, with no effect on past processing.</li>
  <li><strong>Lodge a complaint</strong> — with your local Data Protection Authority. We hope you'll come to us first.</li>
</ul>
<p>To exercise any of these, write to <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>. We respond within 30 days.</p>` },

    { n: 9, id: "children", h: "Children",
      body: `<p>Soma is for users <strong>13 years and older</strong>. Anyone under 16 (or the lower digital-consent age in your country, where one exists — 13 in the US/UK, 14 in Italy/Spain, 15 in France/Czechia, 16 in Germany/Netherlands) should use the App with a parent or guardian.</p>
<p>We don't knowingly collect data from children under 13. If you believe a child has provided data, write to us and we will delete it.</p>` },

    { n: 10, id: "intl", h: "International transfers",
      body: `<p>Our backend is hosted in the EU (Frankfurt, Germany). When you communicate with Apple's services (App Store, iCloud, Apple Health), data may be processed in the United States or other countries under Apple's safeguards. For transfers from the EEA/UK to third countries, we rely on the European Commission's Standard Contractual Clauses where applicable.</p>` },

    { n: 11, id: "security", h: "Security",
      body: `<p>Local data is stored in an encrypted Core Data store protected by the iOS file-data-protection class. In transit, everything moves over TLS 1.3. Account passwords are hashed with Argon2id. Backend access is restricted to a small named team using hardware-key MFA.</p>
<p>No system is perfect. If we ever detect a breach of personal data that creates a risk to you, we will notify you and the relevant authority within 72 hours, as required by law.</p>` },

    { n: 12, id: "changes", h: "Changes to this policy",
      body: `<p>We may update this policy when the App changes or the law changes. The version, effective date, and a short note of what changed appear at the top of this page. For material changes (anything that expands what we collect or how we share it), we'll prompt you in-app before the change takes effect.</p>` },
  ],
  contact: {
    "Email":   `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "Subject":  `“Privacy request” works best.`,
    "Response": `Within 30 days.`,
    "Postal":   `Available on request — write to the email above.`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   Українська
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy.uk = {
  eyebrow: "Приватність",
  title: "Твої заміри — твої.",
  lede: "Soma побудовано навколо однієї простої обіцянки: числа, які ти записуєш, залишаються на твоєму iPhone. Ця сторінка пояснює, що саме ми обробляємо, чого ніколи не бачимо, і що ти можеш з усім цим зробити.",
  effective: "22 травня 2026",
  updated: "22 травня 2026",
  version: "1.0",
  tldr: [
    "Твої заміри живуть на твоєму iPhone. У нас немає копії.",
    "Синхронізація з Apple Health — за вибором, відключається в Налаштуваннях iOS.",
    "Підписку проводить Apple. Ми не бачимо твою картку.",
    "Жодної реклами. Жодного продажу даних. Аналітика третіх сторін — вимкнена за замовчуванням.",
    "Експортуй усе в CSV/PDF або видали все за два натискання."
  ],
  sections: [
    { n: 1, id: "who", h: "Хто ми",
      body: `<p>Soma керується компанією <strong>Павло Танаєв</strong>, незалежний розробник (без юридичної особи) — далі в тексті «ми», «нас» або «Soma». Ми є <em>контролером даних</em> щодо персональних даних, які обробляються у зв'язку з iOS-застосунком Soma («Застосунок») і підпискою Soma+ («Сервіс»).</p>
<p class="muted">Якщо тобі потрібна поштова адреса для офіційного запиту — дивись блок «Контакти» внизу сторінки.</p>` },

    { n: 2, id: "scope", h: "Що покриває ця політика",
      body: `<p>Ця Політика приватності описує, як Застосунок і Сервіс обробляють персональні дані. Вона не поширюється на щось поза Застосунком — на сторонні фітнес-трекери, на сайти, якими ми не керуємо, або на твої розмови з лікарем чи тренером.</p>
<p>Встановлюючи або використовуючи Застосунок, ти підтверджуєш, що прочитав(ла) цю політику. Якщо не згоден(на) — можеш видалити Застосунок і дані; як стерти все одразу — див. <a href="#s-rights">Твої права</a>.</p>` },

    { n: 3, id: "data", h: "Які дані ми обробляємо",
      body: `<h3>3.1 Дані, які ти даєш напряму</h3>
<ul>
  <li><strong>Профіль.</strong> Стать при народженні (потрібна тільки для анатомічної ілюстрації та формули базального метаболізму), дата народження, зріст, одиниці виміру (кг/фунти, см/дюйми).</li>
  <li><strong>Заміри тіла.</strong> Вага, талія, стегна, груди, біцепс, стегно, литка, шия, % жиру — кожен запис з міткою часу, зберігається на твоєму пристрої.</li>
  <li><strong>Цілі.</strong> Цільова вага, цільова дата, опціональні нотатки.</li>
  <li><strong>Нагадування.</strong> Час доби й день тижневого звіту, які ти вибрав(ла).</li>
  <li><strong>Дані акаунта.</strong> Тільки якщо ти створиш акаунт — email і хеш пароля (паролі у відкритому вигляді не зберігаємо). Акаунт <em>опціональний</em>; Застосунок повністю працює без нього.</li>
</ul>
<h3>3.2 Дані з Apple Health (опціонально)</h3>
<p>Якщо ти даси дозвіл, ми читаємо з Apple Health і пишемо в нього на твоєму пристрої такі типи даних. Apple Health залишається на твоєму iPhone — ми не проксіюємо це через наші сервери.</p>
<ul>
  <li>Зріст (читання)</li>
  <li>Маса тіла / вага (читання й запис)</li>
  <li>% жиру в організмі (читання й запис)</li>
  <li>Суха маса тіла, обхват талії (читання, де доступно)</li>
</ul>
<p>Відкликати будь-який дозвіл можна будь-коли в <em>Налаштування iOS → Конфіденційність і безпека → Здоров'я → Soma</em>.</p>
<h3>3.3 Дані з Apple In-App Purchase</h3>
<p>Коли ти оформлюєш підписку Soma+, Apple надсилає нам підписаний чек із підтвердженням статусу підписки, ідентифікатор транзакції, дату першої купівлі та статус продовження. <strong>Ми не отримуємо номер картки, адресу виставлення рахунку чи будь-які платіжні дані</strong> — це все обробляє Apple.</p>
<h3>3.4 Діагностичні дані (за замовчуванням вимкнено для персоналізованих)</h3>
<ul>
  <li><strong>Звіти про збої.</strong> Коли Застосунок падає, ми отримуємо стек виклику, версію iOS і модель пристрою. Жодних персональних даних.</li>
  <li><strong>Анонімні події продукту.</strong> Агреговані лічильники типу «відкрито Quick Add» — лише якщо ти увімкнеш у <em>Профіль → Приватність → Допомогти покращити Soma</em>. За замовчуванням вимкнено.</li>
</ul>` },

    { n: 4, id: "why", h: "Навіщо ми це обробляємо (правова підстава)",
      body: `<table>
  <thead><tr><th>Мета</th><th>Правова підстава (GDPR / Закон України про захист персональних даних)</th></tr></thead>
  <tbody>
    <tr><td>Запуск Застосунку на твоєму пристрої (графіки, тренди, нагадування)</td><td>Виконання договору — ст. 6(1)(b)</td></tr>
    <tr><td>Обробка підписки Soma+</td><td>Виконання договору — ст. 6(1)(b)</td></tr>
    <tr><td>Читання/запис у Apple Health</td><td>Твоя явна згода — ст. 9(2)(a), можна відкликати</td></tr>
    <tr><td>Отримання звітів про збої</td><td>Законний інтерес у стабільності — ст. 6(1)(f)</td></tr>
    <tr><td>Анонімна продуктова аналітика (коли увімкнено)</td><td>Твоя згода — ст. 6(1)(a)</td></tr>
    <tr><td>Відповідь на правові запити</td><td>Юридичний обов'язок — ст. 6(1)(c)</td></tr>
  </tbody>
</table>
<p>Заміри тіла й дані Apple Health — це <strong>дані про здоров'я</strong> у розумінні ст. 9 GDPR. Ми обробляємо їх лише за твоєю явною згодою або коли це строго необхідно для функції, про яку ти попросив(ла).</p>` },

    { n: 5, id: "where", h: "Де живуть твої дані",
      body: `<p>За замовчуванням усе залишається на твоєму iPhone у зашифрованому сховищі Core Data. Дані залишають пристрій тільки в наступних випадках.</p>
<ul>
  <li><strong>Синхронізація з iCloud (опціонально).</strong> Якщо ввімкнеш, iOS синхронізує локальне сховище через твій приватний iCloud. Apple є процесором; дані шифруються в передачі та в спокої. У нас немає доступу.</li>
  <li><strong>Apple Health (опціонально).</strong> Дані рухаються між Застосунком і Apple Health <em>тільки на твоєму пристрої</em>. До наших серверів вони ніколи не доходять.</li>
  <li><strong>Експорт CSV / PDF.</strong> Файл створюється на пристрої. Що з ним робити — твоє рішення.</li>
  <li><strong>Чеки підписки.</strong> Валідуються на серверах Apple; ми зберігаємо анонімний запис (ID користувача, ID продукту, статус, дата закінчення) на нашому бекенді у Франкфурті, Німеччина.</li>
  <li><strong>Акаунт (опціональний).</strong> Якщо ти створив(ла) акаунт — email і хеш пароля на тому самому EU-бекенді. Заміри туди не відправляються.</li>
</ul>` },

    { n: 6, id: "share", h: "З ким ми ділимося",
      body: `<p>Ми не продаємо й не здаємо в оренду дані. Ніколи цього не робили й не будемо. Єдині сторони, з якими ми взаємодіємо:</p>
<table>
  <thead><tr><th>Сторона</th><th>Що отримує і для чого</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>Чеки In-App Purchase (білінг). Apple Health, якщо ти ввімкнеш. Дистрибуція Застосунку.</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>Хостинг нашого бекенду у Франкфурті — анонімні записи чеків і email акаунта (якщо створено).</td></tr>
    <tr><td>Sentry GmbH</td><td>Діагностика збоїв — анонімні стек-трейси.</td></tr>
    <tr><td>Уповноважені органи</td><td>Лише за дійсним судовим рішенням або вимогою регулятора.</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "Скільки ми це зберігаємо",
      body: `<ul>
  <li><strong>Дані на пристрої.</strong> Доки встановлений Застосунок. Стерти можна в <em>Профіль → Приватність → Видалити всі дані</em>.</li>
  <li><strong>Акаунт.</strong> Доки ти його не видалиш. Після видалення запис зникає з активних систем протягом 7 днів і з бекапів — протягом 30 днів.</li>
  <li><strong>Записи підписок.</strong> Протягом дії підписки плюс період, обов'язковий за податковим законодавством країни продавця-реєстратора (зазвичай до 10 років для рахунків — для нас вони анонімні).</li>
  <li><strong>Логи збоїв.</strong> 90 днів, потім видаляються.</li>
</ul>` },

    { n: 8, id: "rights", h: "Твої права",
      body: `<p>Незалежно від країни, ти маєш реальний контроль над своїми даними. Якщо ти в ЄС, Великій Британії, ЄЕЗ, Швейцарії, Україні, Бразилії (LGPD), Японії (APPI), Південній Кореї (PIPA), Туреччині (KVKK) чи Каліфорнії (CCPA/CPRA) — це закріплені законом права. Ми ставимося до всіх однаково незалежно від місця проживання.</p>
<ul>
  <li><strong>Доступ</strong> — отримати копію персональних даних, що ми про тебе зберігаємо.</li>
  <li><strong>Виправлення</strong> — виправити те, що неправильне.</li>
  <li><strong>Видалення</strong> — стерти. Найшвидше — <em>Профіль → Приватність → Видалити всі дані</em>.</li>
  <li><strong>Обмеження / заперечення</strong> — обмежити певну обробку або заперечити проти обробки на основі законного інтересу.</li>
  <li><strong>Переносимість</strong> — отримати дані у машиночитаному форматі (експорт CSV у Застосунку робить саме це).</li>
  <li><strong>Відкликати згоду</strong> — у будь-який момент, без впливу на минулу обробку.</li>
  <li><strong>Поскаржитися</strong> — до місцевого регулятора (в Україні — Уповноваженого ВРУ з прав людини). Ми сподіваємося, що спершу ти прийдеш до нас.</li>
</ul>
<p>Щоб скористатися будь-яким із прав, напиши на <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>. Відповідаємо протягом 30 днів.</p>` },

    { n: 9, id: "children", h: "Діти",
      body: `<p>Soma — для користувачів <strong>13 років і старших</strong>. Особи молодше 16 (або молодшого віку цифрової згоди у твоїй країні — в Україні 14 років за ЗУ «Про захист персональних даних») мають користуватися Застосунком разом із батьками або опікунами.</p>
<p>Ми свідомо не збираємо дані від дітей до 13 років. Якщо вважаєш, що дитина надала дані — напиши нам, ми їх видалимо.</p>` },

    { n: 10, id: "intl", h: "Міжнародні передачі",
      body: `<p>Наш бекенд розміщений у ЄС (Франкфурт, Німеччина). Коли ти спілкуєшся із сервісами Apple (App Store, iCloud, Apple Health), дані можуть оброблятися у США чи інших країнах згідно з гарантіями Apple. Для передач із ЄЕЗ/Великої Британії до третіх країн ми використовуємо Стандартні договірні положення Європейської комісії, де це застосовно.</p>` },

    { n: 11, id: "security", h: "Безпека",
      body: `<p>Локальні дані зберігаються у зашифрованому Core Data із захистом класу даних файлової системи iOS. У передачі — TLS 1.3. Паролі акаунтів хешуються Argon2id. Доступ до бекенду — лише невеликій названій команді з MFA на апаратних ключах.</p>
<p>Жодна система не ідеальна. Якщо ми виявимо порушення персональних даних із ризиком для тебе — повідомимо тебе й регулятора протягом 72 годин, як вимагає закон.</p>` },

    { n: 12, id: "changes", h: "Зміни до цієї політики",
      body: `<p>Ми можемо оновлювати цю політику зі змінами Застосунку чи закону. Версія, дата набуття чинності та короткий опис змін з'являються вгорі сторінки. Про істотні зміни (усе, що розширює збір або шерінг) ми попередимо в Застосунку до того, як зміни наберуть чинності.</p>` },
  ],
  contact: {
    "Email":     `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "Тема":      `«Запит з приватності» — найшвидше.`,
    "Відповідь": `Протягом 30 днів.`,
    "Адреса":    `За запитом — напиши на пошту вище.`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   Español
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy.es = {
  eyebrow: "Privacidad",
  title: "Tus medidas son tuyas.",
  lede: "Soma se construyó sobre una promesa simple: los números que anotas se quedan en tu iPhone. Esta página explica exactamente qué procesamos, qué nunca vemos, y qué puedes hacer con todo ello.",
  effective: "22 de mayo de 2026",
  updated: "22 de mayo de 2026",
  version: "1.0",
  tldr: [
    "Tus medidas viven en tu iPhone. Nosotros no tenemos copia.",
    "La sincronización con Apple Health es opcional y la puedes revocar en Ajustes de iOS.",
    "Apple gestiona las suscripciones. Nunca vemos tu tarjeta.",
    "Sin publicidad. Sin venta de datos. Analítica de terceros desactivada por defecto.",
    "Exporta todo en CSV/PDF, o borra todo con dos toques."
  ],
  sections: [
    { n: 1, id: "who", h: "Quiénes somos",
      body: `<p>Soma está operado por <strong>Pavlo Tanaiev</strong>, desarrollador independiente (sin entidad empresarial) — referido como «nosotros» o «Soma». Somos el responsable del tratamiento de los datos personales que se procesan en relación con la app iOS Soma (la «App») y la suscripción Soma+ (el «Servicio»).</p>
<p class="muted">Si necesitas una dirección postal para una solicitud formal, consulta la sección Contacto al final de la página.</p>` },

    { n: 2, id: "scope", h: "Qué cubre esta política",
      body: `<p>Esta Política describe cómo la App y el Servicio tratan datos personales. No se aplica a nada fuera de la App — ni a rastreadores de terceros, ni a webs que no operamos, ni a tus conversaciones con un médico o entrenador.</p>
<p>Al instalar o usar la App confirmas que has leído esta política. Si no estás de acuerdo, puedes desinstalar la App y borrar tus datos — mira <a href="#s-rights">Tus derechos</a> para borrarlos primero.</p>` },

    { n: 3, id: "data", h: "Qué datos tratamos",
      body: `<h3>3.1 Datos que nos das directamente</h3>
<ul>
  <li><strong>Perfil.</strong> Sexo asignado al nacer (solo para la ilustración anatómica y la fórmula del metabolismo basal), fecha de nacimiento, altura, unidades (kg/lb, cm/in).</li>
  <li><strong>Medidas corporales.</strong> Peso, cintura, cadera, pecho, bíceps, muslo, pantorrilla, cuello, % grasa — con marca de tiempo, guardadas en tu dispositivo.</li>
  <li><strong>Objetivos.</strong> Peso objetivo, fecha objetivo, notas opcionales.</li>
  <li><strong>Recordatorios.</strong> La hora del día y el día del resumen semanal que elijas.</li>
  <li><strong>Credenciales de cuenta.</strong> Solo si decides crear una cuenta — email y hash de la contraseña (nunca guardamos contraseñas en texto plano). La cuenta es <em>opcional</em>; la App funciona sin ella.</li>
</ul>
<h3>3.2 Datos de Apple Health (opcional)</h3>
<p>Si das permiso, leemos y escribimos en Apple Health en tu dispositivo los tipos siguientes. Apple Health permanece en tu iPhone — no pasamos esos datos por nuestros servidores.</p>
<ul>
  <li>Altura (lectura)</li>
  <li>Peso / masa corporal (lectura y escritura)</li>
  <li>Porcentaje de grasa corporal (lectura y escritura)</li>
  <li>Masa magra, circunferencia de cintura (lectura, cuando esté disponible)</li>
</ul>
<p>Puedes revocar cualquier permiso en cualquier momento en <em>Ajustes de iOS → Privacidad y seguridad → Salud → Soma</em>.</p>
<h3>3.3 Datos de Apple In-App Purchase</h3>
<p>Cuando te suscribes a Soma+, Apple nos envía un recibo firmado con tu estado de suscripción, un identificador de transacción, la fecha de compra original y el estado de renovación. <strong>Nunca recibimos tu número de tarjeta, dirección de facturación ni datos de pago</strong> — Apple se encarga de todo eso.</p>
<h3>3.4 Datos de diagnóstico (desactivados por defecto para los personalizados)</h3>
<ul>
  <li><strong>Informes de fallo.</strong> Cuando la App se cierra inesperadamente, recibimos la traza, la versión de iOS y el modelo. Sin datos personales adjuntos.</li>
  <li><strong>Eventos anónimos de producto.</strong> Conteos agregados como «Quick Add abierto» — solo si lo activas en <em>Perfil → Privacidad → Ayuda a mejorar Soma</em>. Desactivado por defecto.</li>
</ul>` },

    { n: 4, id: "why", h: "Por qué lo tratamos (y con qué base legal)",
      body: `<table>
  <thead><tr><th>Finalidad</th><th>Base legal (RGPD)</th></tr></thead>
  <tbody>
    <tr><td>Ejecutar la App en tu dispositivo (gráficos, tendencias, recordatorios)</td><td>Ejecución de un contrato — art. 6(1)(b)</td></tr>
    <tr><td>Procesar tu suscripción Soma+</td><td>Ejecución de un contrato — art. 6(1)(b)</td></tr>
    <tr><td>Leer/escribir en Apple Health</td><td>Tu consentimiento explícito — art. 9(2)(a), revocable</td></tr>
    <tr><td>Recibir informes de fallo</td><td>Interés legítimo en mantener la App funcional — art. 6(1)(f)</td></tr>
    <tr><td>Analítica anónima (cuando aceptas)</td><td>Tu consentimiento — art. 6(1)(a)</td></tr>
    <tr><td>Responder a solicitudes legales</td><td>Obligación legal — art. 6(1)(c)</td></tr>
  </tbody>
</table>
<p>Las medidas corporales y los datos de Apple Health son <strong>datos de salud</strong> (art. 9 RGPD). Solo los procesamos con tu consentimiento explícito o cuando es estrictamente necesario para una función que has solicitado.</p>` },

    { n: 5, id: "where", h: "Dónde viven tus datos",
      body: `<p>Por defecto, todo se queda en tu iPhone, en un almacén Core Data cifrado. Los datos salen del dispositivo solo en estos casos.</p>
<ul>
  <li><strong>Sincronización con iCloud (opcional).</strong> Si la activas, iOS sincroniza el almacén local a través de tu cuenta privada de iCloud. Apple es el encargado del tratamiento; los datos se cifran en tránsito y en reposo. Nosotros no tenemos acceso.</li>
  <li><strong>Apple Health (opcional).</strong> Los datos viajan entre la App y Apple Health <em>solo dentro de tu dispositivo</em>. Nunca llegan a nuestros servidores.</li>
  <li><strong>Exportación CSV / PDF.</strong> El archivo se crea en tu dispositivo. Lo que hagas con él depende de ti.</li>
  <li><strong>Recibos de suscripción.</strong> Validados contra los servidores de Apple; guardamos un registro anónimo (user ID, product ID, estado, expiración) en nuestro backend en Frankfurt, Alemania.</li>
  <li><strong>Cuenta (opcional).</strong> Si la creas, el email y el hash de la contraseña viven en el mismo backend en la UE. Las medidas no se envían allí.</li>
</ul>` },

    { n: 6, id: "share", h: "Con quién compartimos",
      body: `<p>No vendemos ni alquilamos datos. Nunca lo hemos hecho ni lo haremos. Las únicas partes implicadas son:</p>
<table>
  <thead><tr><th>Parte</th><th>Qué recibe y por qué</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>Recibos de In-App Purchase (facturación). Apple Health si lo activas. Distribución de la App.</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>Hosting del backend en Frankfurt — registros anónimos de recibos y email de cuenta (si existe).</td></tr>
    <tr><td>Sentry GmbH</td><td>Diagnóstico de fallos — solo trazas anónimas.</td></tr>
    <tr><td>Autoridades</td><td>Únicamente bajo orden legal válida de un tribunal o regulador competente.</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "Cuánto guardamos las cosas",
      body: `<ul>
  <li><strong>Datos en dispositivo.</strong> Mientras la App esté instalada. Puedes borrarlos en <em>Perfil → Privacidad → Borrar todos los datos</em>.</li>
  <li><strong>Cuenta.</strong> Hasta que la elimines. Tras el borrado, el registro desaparece de los sistemas activos en 7 días y de los backups en 30.</li>
  <li><strong>Registros de suscripción.</strong> Durante la suscripción más el plazo exigido por la ley fiscal del vendedor registrado (normalmente hasta 10 años para facturas — anónimos para nosotros).</li>
  <li><strong>Logs de fallo.</strong> 90 días, luego se eliminan.</li>
</ul>` },

    { n: 8, id: "rights", h: "Tus derechos",
      body: `<p>Vivas donde vivas, tienes control real sobre tus datos. Si estás en la UE, Reino Unido, EEE, Suiza, Brasil (LGPD), Japón (APPI), Corea del Sur (PIPA), Turquía (KVKK) o California (CCPA/CPRA), los siguientes son derechos legales explícitos — y tratamos a todo el mundo igual sin importar dónde viva.</p>
<ul>
  <li><strong>Acceso</strong> — obtener una copia de los datos personales que tenemos sobre ti.</li>
  <li><strong>Rectificación</strong> — corregir lo que esté mal.</li>
  <li><strong>Supresión</strong> — borrar. Lo más rápido es <em>Perfil → Privacidad → Borrar todos los datos</em> en la App.</li>
  <li><strong>Limitación / oposición</strong> — limitar ciertos tratamientos u oponerte a los basados en interés legítimo.</li>
  <li><strong>Portabilidad</strong> — recibir tus datos en formato legible por máquina (la exportación CSV en la App ya lo hace).</li>
  <li><strong>Retirar el consentimiento</strong> — en cualquier momento, sin afectar al tratamiento pasado.</li>
  <li><strong>Reclamación</strong> — ante tu autoridad de protección de datos (en España, la AEPD). Esperamos que vengas a nosotros primero.</li>
</ul>
<p>Para ejercerlos, escribe a <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>. Respondemos en 30 días.</p>` },

    { n: 9, id: "children", h: "Menores",
      body: `<p>Soma es para usuarios de <strong>13 años o más</strong>. Las personas menores de 16 (o la edad de consentimiento digital más baja en tu país — 14 en España, 13 en Reino Unido, 15 en Francia, 16 en Alemania) deberían usar la App con un padre, madre o tutor.</p>
<p>No recopilamos a sabiendas datos de menores de 13. Si crees que un menor ha facilitado datos, escríbenos y los borraremos.</p>` },

    { n: 10, id: "intl", h: "Transferencias internacionales",
      body: `<p>Nuestro backend está en la UE (Frankfurt, Alemania). Al comunicarte con servicios de Apple (App Store, iCloud, Apple Health), los datos pueden tratarse en EE. UU. u otros países bajo las salvaguardas de Apple. Para transferencias desde el EEE/Reino Unido a terceros países usamos las Cláusulas Contractuales Tipo de la Comisión Europea cuando aplica.</p>` },

    { n: 11, id: "security", h: "Seguridad",
      body: `<p>Los datos locales están en un almacén Core Data cifrado con la clase de protección del sistema de archivos de iOS. En tránsito, TLS 1.3. Las contraseñas se cifran con Argon2id. El acceso al backend se restringe a un equipo nombrado y reducido con MFA mediante llaves físicas.</p>
<p>Ningún sistema es perfecto. Si detectamos una brecha de datos con riesgo para ti, te lo notificaremos a ti y a la autoridad pertinente en 72 horas, como exige la ley.</p>` },

    { n: 12, id: "changes", h: "Cambios en esta política",
      body: `<p>Podemos actualizar esta política cuando cambien la App o la ley. La versión, fecha y un breve resumen de los cambios aparecen al inicio de la página. Para cambios sustanciales (ampliar lo que recogemos o compartimos), te avisaremos dentro de la App antes de que entren en vigor.</p>` },
  ],
  contact: {
    "Email":     `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "Asunto":    `«Solicitud de privacidad» funciona bien.`,
    "Respuesta": `En 30 días.`,
    "Postal":    `Disponible bajo solicitud — escribe al correo de arriba.`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   Français
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy.fr = {
  eyebrow: "Confidentialité",
  title: "Vos mensurations vous appartiennent.",
  lede: "Soma repose sur une promesse simple : les chiffres que vous notez restent sur votre iPhone. Cette page explique exactement ce que nous traitons, ce que nous ne voyons jamais, et ce que vous pouvez faire de tout cela.",
  effective: "22 mai 2026",
  updated: "22 mai 2026",
  version: "1.0",
  tldr: [
    "Vos mensurations vivent sur votre iPhone. Nous n'en avons pas de copie.",
    "La synchronisation Apple Health est optionnelle et révocable dans les Réglages iOS.",
    "Les abonnements sont facturés par Apple. Nous ne voyons jamais votre carte.",
    "Pas de publicité. Aucune vente de données. Analytique tierce désactivée par défaut.",
    "Exportez tout en CSV/PDF, ou supprimez tout en deux gestes."
  ],
  sections: [
    { n: 1, id: "who", h: "Qui nous sommes",
      body: `<p>Soma est exploité par <strong>Pavlo Tanaiev</strong>, développeur indépendant (sans entité commerciale) — désignée ici par « nous » ou « Soma ». Nous sommes le responsable de traitement des données personnelles traitées en lien avec l'application iOS Soma (l'« App ») et l'abonnement Soma+ (le « Service »).</p>
<p class="muted">Pour une adresse postale en vue d'une demande formelle, voir la section Contact en bas de page.</p>` },

    { n: 2, id: "scope", h: "Ce que couvre cette politique",
      body: `<p>Cette Politique décrit la manière dont l'App et le Service traitent les données personnelles. Elle ne couvre pas ce qui se passe hors de l'App — trackers tiers, sites que nous n'opérons pas, ou échanges avec un médecin ou un coach.</p>
<p>En installant ou utilisant l'App, vous confirmez avoir lu cette politique. Si vous n'êtes pas d'accord, vous pouvez supprimer l'App et vos données — voir <a href="#s-rights">Vos droits</a> pour tout effacer d'abord.</p>` },

    { n: 3, id: "data", h: "Quelles données nous traitons",
      body: `<h3>3.1 Données que vous nous donnez directement</h3>
<ul>
  <li><strong>Profil.</strong> Sexe assigné à la naissance (utilisé uniquement pour l'illustration anatomique et la formule du métabolisme de base), date de naissance, taille, unités (kg/lb, cm/in).</li>
  <li><strong>Mensurations.</strong> Poids, taille (tour), hanches, poitrine, biceps, cuisse, mollet, cou, % de masse grasse — chaque entrée horodatée, stockée sur votre appareil.</li>
  <li><strong>Objectifs.</strong> Poids cible, date cible, notes optionnelles.</li>
  <li><strong>Rappels.</strong> L'heure et le jour du bilan hebdomadaire que vous choisissez.</li>
  <li><strong>Identifiants de compte.</strong> Uniquement si vous créez un compte — adresse e-mail et hash du mot de passe (jamais en clair). Le compte est <em>optionnel</em>.</li>
</ul>
<h3>3.2 Données depuis Apple Health (optionnel)</h3>
<p>Si vous le permettez, nous lisons et écrivons dans Apple Health, sur votre appareil, les types suivants. Apple Health reste sur votre iPhone — rien ne transite par nos serveurs.</p>
<ul>
  <li>Taille (lecture)</li>
  <li>Poids / masse corporelle (lecture &amp; écriture)</li>
  <li>Pourcentage de masse grasse (lecture &amp; écriture)</li>
  <li>Masse maigre, tour de taille (lecture, si disponible)</li>
</ul>
<p>Vous pouvez révoquer toute autorisation à tout moment dans <em>Réglages iOS → Confidentialité et sécurité → Santé → Soma</em>.</p>
<h3>3.3 Données depuis Apple In-App Purchase</h3>
<p>Lors d'un abonnement Soma+, Apple nous envoie un reçu signé confirmant l'état de l'abonnement, un identifiant de transaction, la date d'achat initiale et l'état de renouvellement. <strong>Nous ne recevons jamais votre numéro de carte, adresse de facturation ni détails de paiement</strong> — c'est Apple qui s'en charge.</p>
<h3>3.4 Données de diagnostic (par défaut, désactivées pour les personnalisées)</h3>
<ul>
  <li><strong>Rapports de plantage.</strong> En cas de crash, nous recevons la trace, la version iOS et le modèle d'appareil. Aucune donnée personnelle.</li>
  <li><strong>Événements produit anonymes.</strong> Compteurs agrégés type « ouverture Quick Add » — uniquement si vous l'activez dans <em>Profil → Confidentialité → Aider à améliorer Soma</em>. Désactivé par défaut.</li>
</ul>` },

    { n: 4, id: "why", h: "Pourquoi (et sur quelle base légale)",
      body: `<table>
  <thead><tr><th>Finalité</th><th>Base légale (RGPD)</th></tr></thead>
  <tbody>
    <tr><td>Exécuter l'App sur votre appareil (graphiques, tendances, rappels)</td><td>Exécution d'un contrat — art. 6(1)(b)</td></tr>
    <tr><td>Traiter votre abonnement Soma+</td><td>Exécution d'un contrat — art. 6(1)(b)</td></tr>
    <tr><td>Lire/écrire dans Apple Health</td><td>Consentement explicite — art. 9(2)(a), révocable</td></tr>
    <tr><td>Recevoir les rapports de plantage</td><td>Intérêt légitime à maintenir l'App — art. 6(1)(f)</td></tr>
    <tr><td>Analytique anonyme (sur consentement)</td><td>Consentement — art. 6(1)(a)</td></tr>
    <tr><td>Répondre aux demandes légales</td><td>Obligation légale — art. 6(1)(c)</td></tr>
  </tbody>
</table>
<p>Les mensurations et les données Apple Health sont des <strong>données de santé</strong> (art. 9 RGPD). Nous ne les traitons qu'avec votre consentement explicite ou lorsque c'est strictement nécessaire pour une fonctionnalité que vous avez demandée.</p>` },

    { n: 5, id: "where", h: "Où vivent vos données",
      body: `<p>Par défaut, tout reste sur votre iPhone, dans un stockage Core Data chiffré. Les données ne quittent l'appareil que dans les cas suivants.</p>
<ul>
  <li><strong>Synchronisation iCloud (optionnelle).</strong> Si vous l'activez, iOS synchronise via votre compte iCloud privé. Apple est sous-traitant ; les données sont chiffrées en transit et au repos. Nous n'y avons pas accès.</li>
  <li><strong>Apple Health (optionnel).</strong> Les données circulent entre l'App et Apple Health <em>sur votre appareil uniquement</em>. Elles n'arrivent jamais sur nos serveurs.</li>
  <li><strong>Export CSV / PDF.</strong> Le fichier est créé sur votre appareil. Vous décidez ensuite.</li>
  <li><strong>Reçus d'abonnement.</strong> Validés auprès d'Apple ; nous stockons un enregistrement anonyme (user ID, product ID, statut, expiration) sur notre back-end à Francfort, Allemagne.</li>
  <li><strong>Compte (optionnel).</strong> Si vous en créez un, l'e-mail et le hash du mot de passe vivent sur le même back-end UE. Les mensurations n'y sont pas envoyées.</li>
</ul>` },

    { n: 6, id: "share", h: "Avec qui nous partageons",
      body: `<p>Nous ne vendons ni ne louons de données. Jamais. Les seules parties impliquées sont :</p>
<table>
  <thead><tr><th>Partie</th><th>Ce qu'elle reçoit et pourquoi</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>Reçus In-App Purchase (facturation). Apple Health si activé. Distribution de l'App.</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>Hébergement du back-end à Francfort — enregistrements anonymes de reçus et e-mail du compte (le cas échéant).</td></tr>
    <tr><td>Sentry GmbH</td><td>Diagnostic de plantages — traces anonymes uniquement.</td></tr>
    <tr><td>Autorités</td><td>Uniquement sur réquisition légale valide d'un tribunal ou régulateur compétent.</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "Durées de conservation",
      body: `<ul>
  <li><strong>Données sur l'appareil.</strong> Tant que l'App est installée. Effacement via <em>Profil → Confidentialité → Tout supprimer</em>.</li>
  <li><strong>Compte.</strong> Jusqu'à suppression. Ensuite : retiré des systèmes actifs sous 7 jours, des sauvegardes sous 30 jours.</li>
  <li><strong>Enregistrements d'abonnement.</strong> Pendant la durée de l'abonnement, plus la durée exigée par la loi fiscale du vendeur enregistré (typiquement jusqu'à 10 ans pour les factures — anonymes pour nous).</li>
  <li><strong>Journaux de plantage.</strong> 90 jours, puis suppression.</li>
</ul>` },

    { n: 8, id: "rights", h: "Vos droits",
      body: `<p>Où que vous viviez, vous avez un contrôle réel sur vos données. Si vous êtes en UE, au Royaume-Uni, dans l'EEE, en Suisse, au Brésil (LGPD), au Japon (APPI), en Corée du Sud (PIPA), en Turquie (KVKK) ou en Californie (CCPA/CPRA), ces droits sont juridiquement contraignants — et nous traitons tout le monde de la même façon où qu'il se trouve.</p>
<ul>
  <li><strong>Accès</strong> — obtenir copie des données personnelles vous concernant.</li>
  <li><strong>Rectification</strong> — corriger ce qui est inexact.</li>
  <li><strong>Effacement</strong> — supprimer. Le plus rapide : <em>Profil → Confidentialité → Tout supprimer</em>.</li>
  <li><strong>Limitation / opposition</strong> — limiter certains traitements ou vous opposer à ceux fondés sur l'intérêt légitime.</li>
  <li><strong>Portabilité</strong> — recevoir vos données dans un format lisible (l'export CSV de l'App le fait directement).</li>
  <li><strong>Retrait du consentement</strong> — à tout moment, sans effet rétroactif.</li>
  <li><strong>Réclamation</strong> — auprès de votre autorité (en France, la CNIL). Nous espérons qu'on en parlera d'abord ensemble.</li>
</ul>
<p>Écrivez à <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>. Réponse sous 30 jours.</p>` },

    { n: 9, id: "children", h: "Enfants",
      body: `<p>Soma est destiné aux utilisateurs <strong>de 13 ans et plus</strong>. En France, l'âge du consentement numérique est de 15 ans : en-dessous, l'usage de l'App doit se faire avec l'accord d'un parent ou tuteur.</p>
<p>Nous ne collectons pas sciemment de données d'enfants de moins de 13 ans. Si vous pensez qu'un enfant a fourni des données, écrivez-nous : nous les supprimerons.</p>` },

    { n: 10, id: "intl", h: "Transferts internationaux",
      body: `<p>Notre back-end est en UE (Francfort, Allemagne). Lors d'échanges avec les services Apple (App Store, iCloud, Apple Health), des données peuvent être traitées aux États-Unis ou ailleurs, sous les garanties d'Apple. Pour les transferts depuis l'EEE/RU vers des pays tiers, nous nous appuyons sur les Clauses Contractuelles Types de la Commission européenne lorsque c'est applicable.</p>` },

    { n: 11, id: "security", h: "Sécurité",
      body: `<p>Les données locales sont dans un stockage Core Data chiffré, protégé par la classe de protection de données d'iOS. En transit, TLS 1.3. Les mots de passe de compte sont hashés avec Argon2id. L'accès au back-end est restreint à une petite équipe nommée, avec MFA par clés matérielles.</p>
<p>Aucun système n'est parfait. Si nous détections une violation de données entraînant un risque pour vous, nous vous en informerions ainsi que l'autorité compétente sous 72 heures, comme la loi l'exige.</p>` },

    { n: 12, id: "changes", h: "Modifications de cette politique",
      body: `<p>Nous pouvons mettre à jour cette politique en cas d'évolution de l'App ou du droit. Version, date d'effet et résumé des changements figurent en haut de page. Pour les modifications substantielles (élargissement de la collecte ou du partage), vous serez informé dans l'App avant leur entrée en vigueur.</p>` },
  ],
  contact: {
    "E-mail":   `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "Objet":    `« Demande confidentialité » fonctionne bien.`,
    "Réponse":  `Sous 30 jours.`,
    "Postale":  `Sur demande — écrivez à l'adresse e-mail ci-dessus.`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   Deutsch
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy.de = {
  eyebrow: "Datenschutz",
  title: "Deine Maße gehören dir.",
  lede: "Soma steht für ein einfaches Versprechen: Die Zahlen, die du notierst, bleiben auf deinem iPhone. Diese Seite erklärt genau, was wir verarbeiten, was wir nie sehen, und was du in jedem dieser Fälle tun kannst.",
  effective: "22. Mai 2026",
  updated: "22. Mai 2026",
  version: "1.0",
  tldr: [
    "Deine Maße liegen auf deinem iPhone. Wir haben keine Kopie.",
    "Die Apple-Health-Synchronisation ist optional und in den iOS-Einstellungen widerrufbar.",
    "Abos rechnet Apple ab. Wir sehen deine Karte nie.",
    "Keine Werbung. Kein Datenverkauf. Drittanbieter-Analytics ist standardmäßig aus.",
    "Exportiere alles als CSV/PDF — oder lösche alles mit zwei Taps."
  ],
  sections: [
    { n: 1, id: "who", h: "Wer wir sind",
      body: `<p>Soma wird von <strong>Pavlo Tanaiev</strong>, unabhängiger Entwickler (kein Unternehmen) betrieben — in dieser Erklärung „wir", „uns" oder „Soma". Wir sind Verantwortlicher i.S.d. Art. 4 Nr. 7 DSGVO für die in Verbindung mit der iOS-App Soma (die „App") und dem Abonnement Soma+ (der „Dienst") verarbeiteten personenbezogenen Daten.</p>
<p class="muted">Eine Postadresse für förmliche Anfragen findest du im Abschnitt Kontakt am Seitenende.</p>` },

    { n: 2, id: "scope", h: "Was diese Erklärung abdeckt",
      body: `<p>Diese Datenschutzerklärung beschreibt, wie die App und der Dienst personenbezogene Daten verarbeiten. Sie gilt nicht für Dinge außerhalb der App — keine Drittanbieter-Tracker, keine Websites, die wir nicht betreiben, und nicht für deine Gespräche mit Ärztinnen oder Coaches.</p>
<p>Mit Installation oder Nutzung der App bestätigst du, diese Erklärung gelesen zu haben. Bist du nicht einverstanden, kannst du die App und deine Daten löschen — siehe <a href="#s-rights">Deine Rechte</a>, um alles vorher zu entfernen.</p>` },

    { n: 3, id: "data", h: "Welche Daten wir verarbeiten",
      body: `<h3>3.1 Daten, die du uns direkt gibst</h3>
<ul>
  <li><strong>Profil.</strong> Bei Geburt zugewiesenes Geschlecht (nur für die anatomische Illustration und die Grundumsatzformel), Geburtsdatum, Größe, Einheiten (kg/lb, cm/in).</li>
  <li><strong>Körpermaße.</strong> Gewicht, Taille, Hüfte, Brust, Bizeps, Oberschenkel, Wade, Hals, Körperfett-Anteil — jeweils mit Zeitstempel auf deinem Gerät gespeichert.</li>
  <li><strong>Ziele.</strong> Zielgewicht, Zieldatum, optionale Notizen.</li>
  <li><strong>Erinnerungen.</strong> Tageszeit und Wochentag für die Zusammenfassung, die du wählst.</li>
  <li><strong>Zugangsdaten.</strong> Nur wenn du ein Konto anlegst — E-Mail und Passwort-Hash (Klartext-Passwörter speichern wir nie). Das Konto ist <em>optional</em>.</li>
</ul>
<h3>3.2 Daten aus Apple Health (optional)</h3>
<p>Wenn du es erlaubst, lesen und schreiben wir auf deinem Gerät folgende Apple-Health-Datentypen. Apple Health verbleibt auf deinem iPhone — nichts läuft über unsere Server.</p>
<ul>
  <li>Körpergröße (lesen)</li>
  <li>Körpergewicht (lesen &amp; schreiben)</li>
  <li>Körperfettanteil (lesen &amp; schreiben)</li>
  <li>Fettfreie Masse, Taillenumfang (lesen, sofern verfügbar)</li>
</ul>
<p>Du kannst alle Berechtigungen jederzeit widerrufen unter <em>iOS-Einstellungen → Datenschutz &amp; Sicherheit → Health → Soma</em>.</p>
<h3>3.3 Daten aus Apple In-App-Käufen</h3>
<p>Schließt du Soma+ ab, sendet Apple uns einen signierten Beleg mit Abostatus, Transaktions-ID, Ursprungskaufdatum und Erneuerungsstatus. <strong>Kartennummer, Rechnungsanschrift oder Zahlungsdetails erreichen uns nie</strong> — das alles handhabt Apple.</p>
<h3>3.4 Diagnosedaten (für personalisierte standardmäßig aus)</h3>
<ul>
  <li><strong>Absturzberichte.</strong> Bei einem Absturz erhalten wir Stacktrace, iOS-Version und Gerätemodell. Keine personenbezogenen Daten anbei.</li>
  <li><strong>Anonyme Produktereignisse.</strong> Aggregierte Zähler wie „Quick Add geöffnet" — nur, wenn du es unter <em>Profil → Datenschutz → Soma verbessern</em> aktivierst. Standardmäßig aus.</li>
</ul>` },

    { n: 4, id: "why", h: "Warum wir verarbeiten (Rechtsgrundlage)",
      body: `<table>
  <thead><tr><th>Zweck</th><th>Rechtsgrundlage (DSGVO)</th></tr></thead>
  <tbody>
    <tr><td>App auf deinem Gerät ausführen (Diagramme, Trends, Erinnerungen)</td><td>Vertragserfüllung — Art. 6 Abs. 1 lit. b</td></tr>
    <tr><td>Soma+-Abo abwickeln</td><td>Vertragserfüllung — Art. 6 Abs. 1 lit. b</td></tr>
    <tr><td>Lese-/Schreibzugriff auf Apple Health</td><td>Ausdrückliche Einwilligung — Art. 9 Abs. 2 lit. a, widerrufbar</td></tr>
    <tr><td>Absturzberichte erhalten</td><td>Berechtigtes Interesse am Funktionieren der App — Art. 6 Abs. 1 lit. f</td></tr>
    <tr><td>Anonyme Produktanalytik (bei Einwilligung)</td><td>Einwilligung — Art. 6 Abs. 1 lit. a</td></tr>
    <tr><td>Rechtsanfragen bearbeiten</td><td>Rechtspflicht — Art. 6 Abs. 1 lit. c</td></tr>
  </tbody>
</table>
<p>Körpermaße und Apple-Health-Daten sind <strong>Gesundheitsdaten</strong> nach Art. 9 DSGVO. Wir verarbeiten sie nur bei ausdrücklicher Einwilligung oder soweit für eine von dir angeforderte Funktion zwingend erforderlich.</p>` },

    { n: 5, id: "where", h: "Wo deine Daten liegen",
      body: `<p>Standardmäßig bleibt alles auf deinem iPhone in einem verschlüsselten Core-Data-Speicher. Daten verlassen das Gerät nur in folgenden Fällen.</p>
<ul>
  <li><strong>iCloud-Sync (optional).</strong> Aktiviert, synchronisiert iOS den lokalen Speicher über deinen privaten iCloud-Account. Apple ist Auftragsverarbeiter; verschlüsselt bei Übertragung und Speicherung. Wir haben keinen Zugriff.</li>
  <li><strong>Apple Health (optional).</strong> Daten fließen <em>nur auf deinem Gerät</em> zwischen App und Apple Health. Sie erreichen unsere Server nie.</li>
  <li><strong>CSV-/PDF-Export.</strong> Die Datei entsteht auf deinem Gerät. Was du damit machst, ist deine Sache.</li>
  <li><strong>Abo-Belege.</strong> Werden gegen Apple-Server validiert; wir speichern einen anonymen Datensatz (User-ID, Produkt-ID, Status, Ablauf) auf unserem Backend in Frankfurt am Main.</li>
  <li><strong>Konto (optional).</strong> Falls erstellt, liegen E-Mail und Passwort-Hash auf demselben EU-Backend. Maße landen dort nicht.</li>
</ul>` },

    { n: 6, id: "share", h: "Mit wem wir teilen",
      body: `<p>Wir verkaufen oder vermieten keine Daten. Niemals. Beteiligt sind ausschließlich:</p>
<table>
  <thead><tr><th>Partei</th><th>Was sie erhält und warum</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>In-App-Purchase-Belege (Abrechnung). Apple Health, falls aktiviert. App-Distribution.</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>Hosting des Backends in Frankfurt — anonyme Beleg-Datensätze und ggf. Konto-E-Mail.</td></tr>
    <tr><td>Sentry GmbH</td><td>Absturzdiagnose — ausschließlich anonyme Stacktraces.</td></tr>
    <tr><td>Behörden</td><td>Nur auf wirksame rechtliche Anordnung eines zuständigen Gerichts oder Regulators.</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "Wie lange wir aufbewahren",
      body: `<ul>
  <li><strong>Geräte-Daten.</strong> Solange die App installiert ist. Löschen unter <em>Profil → Datenschutz → Alle Daten löschen</em>.</li>
  <li><strong>Konto.</strong> Bis zur Löschung. Danach in 7 Tagen aus aktiven Systemen, in 30 Tagen aus Backups entfernt.</li>
  <li><strong>Abo-Datensätze.</strong> Über die Abolaufzeit zuzüglich der nach Steuerrecht des Verkaufsregistrierers nötigen Frist (i. d. R. bis zu 10 Jahre für Rechnungen — anonym für uns).</li>
  <li><strong>Absturz-Logs.</strong> 90 Tage, dann gelöscht.</li>
</ul>` },

    { n: 8, id: "rights", h: "Deine Rechte",
      body: `<p>Egal wo du lebst — du hast echte Kontrolle. In EU, UK, EWR, Schweiz, Brasilien (LGPD), Japan (APPI), Südkorea (PIPA), Türkei (KVKK) oder Kalifornien (CCPA/CPRA) sind dies ausdrücklich gesetzliche Rechte — wir behandeln aber alle gleich.</p>
<ul>
  <li><strong>Auskunft</strong> — Kopie der bei uns gespeicherten personenbezogenen Daten.</li>
  <li><strong>Berichtigung</strong> — Falsches korrigieren.</li>
  <li><strong>Löschung</strong> — am schnellsten via <em>Profil → Datenschutz → Alle Daten löschen</em>.</li>
  <li><strong>Einschränkung / Widerspruch</strong> — bestimmte Verarbeitung beschränken oder berechtigten Interessen widersprechen.</li>
  <li><strong>Datenübertragbarkeit</strong> — Daten maschinenlesbar erhalten (CSV-Export tut genau das).</li>
  <li><strong>Einwilligung widerrufen</strong> — jederzeit, ohne Auswirkung auf vergangene Verarbeitung.</li>
  <li><strong>Beschwerde</strong> — bei deiner Aufsichtsbehörde (in Deutschland die Landes-Datenschutzbehörde). Wir hoffen, du sprichst zuerst mit uns.</li>
</ul>
<p>Schreib uns: <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>. Antwort innerhalb von 30 Tagen.</p>` },

    { n: 9, id: "children", h: "Kinder",
      body: `<p>Soma richtet sich an Nutzer ab <strong>13 Jahren</strong>. In Deutschland liegt die Einwilligungsfähigkeit für Datenverarbeitung bei 16 Jahren — darunter ist die Zustimmung der Erziehungsberechtigten erforderlich.</p>
<p>Wir erheben nicht wissentlich Daten von Kindern unter 13. Glaubst du, ein Kind hat Daten übermittelt, schreib uns — wir löschen sie.</p>` },

    { n: 10, id: "intl", h: "Internationale Übermittlungen",
      body: `<p>Unser Backend steht in der EU (Frankfurt am Main). Bei der Kommunikation mit Apple-Diensten (App Store, iCloud, Apple Health) können Daten in den USA oder anderen Ländern unter Apples Garantien verarbeitet werden. Für Übermittlungen aus EWR/UK in Drittländer stützen wir uns, wo einschlägig, auf die Standardvertragsklauseln der Europäischen Kommission.</p>` },

    { n: 11, id: "security", h: "Sicherheit",
      body: `<p>Lokale Daten liegen in einem verschlüsselten Core-Data-Speicher unter der iOS-Dateischutzklasse. Übertragung via TLS 1.3. Konto-Passwörter werden mit Argon2id gehashed. Backend-Zugang ist auf ein kleines namentliches Team mit Hardware-MFA beschränkt.</p>
<p>Kein System ist perfekt. Erkennen wir eine Datenschutzverletzung mit Risiko für dich, benachrichtigen wir dich und die zuständige Behörde gesetzeskonform innerhalb von 72 Stunden.</p>` },

    { n: 12, id: "changes", h: "Änderungen dieser Erklärung",
      body: `<p>Wir aktualisieren diese Erklärung, wenn sich App oder Recht ändern. Version, Stichtag und kurze Änderungsnotiz erscheinen oben auf der Seite. Bei wesentlichen Änderungen (erweiterte Erhebung oder Weitergabe) informieren wir dich vor Inkrafttreten in der App.</p>` },
  ],
  contact: {
    "E-Mail":   `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "Betreff":  `„Datenschutzanfrage" hilft am schnellsten.`,
    "Antwort":  `Innerhalb von 30 Tagen.`,
    "Postal":   `Auf Anfrage — schreibe an die E-Mail-Adresse oben.`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   Italiano
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy.it = {
  eyebrow: "Privacy",
  title: "Le tue misure sono tue.",
  lede: "Soma si regge su una promessa semplice: i numeri che annoti restano sul tuo iPhone. Questa pagina spiega esattamente cosa trattiamo, cosa non vediamo mai, e cosa puoi fare di tutto questo.",
  effective: "22 maggio 2026",
  updated: "22 maggio 2026",
  version: "1.0",
  tldr: [
    "Le tue misure vivono sul tuo iPhone. Noi non ne abbiamo copia.",
    "La sincronizzazione con Apple Health è opzionale e revocabile dalle Impostazioni iOS.",
    "Gli abbonamenti li fattura Apple. Non vediamo mai la tua carta.",
    "Niente pubblicità. Niente vendita di dati. L'analytics di terze parti è disattivato per default.",
    "Esporta tutto in CSV/PDF, o cancella tutto in due tap."
  ],
  sections: [
    { n: 1, id: "who", h: "Chi siamo",
      body: `<p>Soma è gestita da <strong>Pavlo Tanaiev</strong>, sviluppatore indipendente (nessuna entità aziendale) — riferita in questa informativa come «noi» o «Soma». Siamo titolari del trattamento dei dati personali trattati in relazione all'app iOS Soma (l'«App») e all'abbonamento Soma+ (il «Servizio»).</p>
<p class="muted">Se serve un indirizzo postale per una richiesta formale, vedi la sezione Contatti a fondo pagina.</p>` },

    { n: 2, id: "scope", h: "Cosa copre questa informativa",
      body: `<p>Questa informativa descrive come l'App e il Servizio trattano i dati personali. Non copre nulla al di fuori dell'App — non tracker di terzi, non siti che non gestiamo, non i tuoi colloqui con medico o coach.</p>
<p>Installando o usando l'App confermi di averla letta. Se non sei d'accordo, puoi disinstallare l'App e cancellare i dati — vedi <a href="#s-rights">I tuoi diritti</a> per ripulire tutto prima.</p>` },

    { n: 3, id: "data", h: "Quali dati trattiamo",
      body: `<h3>3.1 Dati che ci dai direttamente</h3>
<ul>
  <li><strong>Profilo.</strong> Sesso assegnato alla nascita (solo per scegliere illustrazione anatomica e formula del metabolismo basale), data di nascita, altezza, unità (kg/lb, cm/in).</li>
  <li><strong>Misure corporee.</strong> Peso, vita, fianchi, petto, bicipite, coscia, polpaccio, collo, % massa grassa — con timestamp, salvate sul dispositivo.</li>
  <li><strong>Obiettivi.</strong> Peso obiettivo, data obiettivo, note opzionali.</li>
  <li><strong>Promemoria.</strong> L'orario e il giorno del riepilogo settimanale che scegli.</li>
  <li><strong>Credenziali account.</strong> Solo se decidi di crearne uno — email e hash della password (mai password in chiaro). L'account è <em>opzionale</em>.</li>
</ul>
<h3>3.2 Dati da Apple Health (opzionale)</h3>
<p>Se autorizzi, leggiamo e scriviamo su Apple Health, sul tuo dispositivo, i seguenti tipi. Apple Health resta sul tuo iPhone — non passa dai nostri server.</p>
<ul>
  <li>Altezza (lettura)</li>
  <li>Peso / massa corporea (lettura e scrittura)</li>
  <li>Percentuale di massa grassa (lettura e scrittura)</li>
  <li>Massa magra, circonferenza vita (lettura, se disponibili)</li>
</ul>
<p>Puoi revocare qualunque permesso in qualunque momento da <em>Impostazioni iOS → Privacy e sicurezza → Salute → Soma</em>.</p>
<h3>3.3 Dati da Apple In-App Purchase</h3>
<p>Quando ti abboni a Soma+, Apple ci invia una ricevuta firmata con lo stato dell'abbonamento, un identificativo transazione, la data di primo acquisto e lo stato di rinnovo. <strong>Non riceviamo mai numero di carta, indirizzo di fatturazione o dati di pagamento</strong> — li gestisce Apple.</p>
<h3>3.4 Dati di diagnostica (per quelli personalizzati, off di default)</h3>
<ul>
  <li><strong>Crash report.</strong> In caso di crash riceviamo stack trace, versione iOS e modello del dispositivo. Nessun dato personale allegato.</li>
  <li><strong>Eventi prodotto anonimi.</strong> Conteggi aggregati tipo «Quick Add aperto» — solo se lo attivi in <em>Profilo → Privacy → Aiuta a migliorare Soma</em>. Off di default.</li>
</ul>` },

    { n: 4, id: "why", h: "Perché trattiamo (e in base a cosa)",
      body: `<table>
  <thead><tr><th>Finalità</th><th>Base giuridica (GDPR)</th></tr></thead>
  <tbody>
    <tr><td>Eseguire l'App sul tuo dispositivo (grafici, trend, promemoria)</td><td>Esecuzione di un contratto — art. 6(1)(b)</td></tr>
    <tr><td>Gestire il tuo abbonamento Soma+</td><td>Esecuzione di un contratto — art. 6(1)(b)</td></tr>
    <tr><td>Lettura/scrittura su Apple Health</td><td>Consenso esplicito — art. 9(2)(a), revocabile</td></tr>
    <tr><td>Ricevere crash report</td><td>Legittimo interesse al funzionamento dell'App — art. 6(1)(f)</td></tr>
    <tr><td>Analytics di prodotto anonime (su consenso)</td><td>Consenso — art. 6(1)(a)</td></tr>
    <tr><td>Rispondere a richieste legali</td><td>Obbligo legale — art. 6(1)(c)</td></tr>
  </tbody>
</table>
<p>Le misure corporee e i dati Apple Health sono <strong>dati relativi alla salute</strong> (art. 9 GDPR). Li trattiamo solo con consenso esplicito o se strettamente necessari a una funzione che hai richiesto.</p>` },

    { n: 5, id: "where", h: "Dove vivono i tuoi dati",
      body: `<p>Di default, tutto resta sul tuo iPhone in uno storage Core Data cifrato. I dati lasciano il dispositivo solo in questi casi.</p>
<ul>
  <li><strong>Sync iCloud (opzionale).</strong> Se attivi, iOS sincronizza tramite il tuo account iCloud privato. Apple è responsabile del trattamento; dati cifrati in transito e a riposo. Noi non vi accediamo.</li>
  <li><strong>Apple Health (opzionale).</strong> I dati passano fra App e Apple Health <em>solo sul tuo dispositivo</em>. Non arrivano ai nostri server.</li>
  <li><strong>Export CSV / PDF.</strong> Il file nasce sul tuo dispositivo. Sei tu a decidere il resto.</li>
  <li><strong>Ricevute di abbonamento.</strong> Validate sui server Apple; conserviamo un record anonimo (user ID, product ID, stato, scadenza) sul nostro back-end a Francoforte, Germania.</li>
  <li><strong>Account (opzionale).</strong> Se ne crei uno, email e hash password vivono sullo stesso back-end UE. Le misure non vi vengono inviate.</li>
</ul>` },

    { n: 6, id: "share", h: "Con chi condividiamo",
      body: `<p>Non vendiamo né affittiamo dati. Mai fatto, non faremo. Le sole parti coinvolte sono:</p>
<table>
  <thead><tr><th>Parte</th><th>Cosa riceve e perché</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>Ricevute In-App Purchase (fatturazione). Apple Health se attivato. Distribuzione App.</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>Hosting del back-end a Francoforte — record anonimi di ricevuta ed email account (se presente).</td></tr>
    <tr><td>Sentry GmbH</td><td>Diagnostica crash — solo stack trace anonimi.</td></tr>
    <tr><td>Autorità</td><td>Solo a fronte di ordine legale valido di un'autorità competente.</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "Per quanto conserviamo",
      body: `<ul>
  <li><strong>Dati su dispositivo.</strong> Finché l'App è installata. Cancellazione da <em>Profilo → Privacy → Elimina tutti i dati</em>.</li>
  <li><strong>Account.</strong> Finché non lo elimini. Dopo: rimosso dai sistemi attivi entro 7 giorni, dai backup entro 30.</li>
  <li><strong>Record di abbonamento.</strong> Per la durata dell'abbonamento più il periodo richiesto dalla legge fiscale del venditore registrato (di norma fino a 10 anni per le fatture — per noi anonime).</li>
  <li><strong>Log crash.</strong> 90 giorni, poi cancellati.</li>
</ul>` },

    { n: 8, id: "rights", h: "I tuoi diritti",
      body: `<p>Dovunque tu viva, hai un controllo reale sui tuoi dati. In UE, UK, SEE, Svizzera, Brasile (LGPD), Giappone (APPI), Corea del Sud (PIPA), Turchia (KVKK) o California (CCPA/CPRA) si tratta di diritti espliciti — trattiamo tutti allo stesso modo, ovunque siano.</p>
<ul>
  <li><strong>Accesso</strong> — copia dei dati personali che teniamo.</li>
  <li><strong>Rettifica</strong> — correggere ciò che è errato.</li>
  <li><strong>Cancellazione</strong> — la via più veloce è <em>Profilo → Privacy → Elimina tutti i dati</em>.</li>
  <li><strong>Limitazione / opposizione</strong> — limitare certi trattamenti o opporsi a quelli su interesse legittimo.</li>
  <li><strong>Portabilità</strong> — ricevere i dati in formato leggibile (l'export CSV nell'App lo fa).</li>
  <li><strong>Revoca consenso</strong> — in qualunque momento, senza effetto sul passato.</li>
  <li><strong>Reclamo</strong> — al Garante (in Italia, il Garante per la protezione dei dati personali). Speriamo tu venga prima da noi.</li>
</ul>
<p>Scrivi a <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>. Rispondiamo entro 30 giorni.</p>` },

    { n: 9, id: "children", h: "Minori",
      body: `<p>Soma è per utenti dai <strong>13 anni in su</strong>. In Italia, l'età del consenso digitale è 14 anni: al di sotto, l'uso dell'App richiede il consenso di un genitore o tutore.</p>
<p>Non raccogliamo consapevolmente dati di minori di 13 anni. Se ritieni che un minore abbia fornito dati, scrivici: li elimineremo.</p>` },

    { n: 10, id: "intl", h: "Trasferimenti internazionali",
      body: `<p>Il nostro back-end è in UE (Francoforte, Germania). Comunicando con servizi Apple (App Store, iCloud, Apple Health) i dati potrebbero essere trattati negli USA o altrove con le garanzie di Apple. Per trasferimenti dal SEE/UK verso paesi terzi facciamo affidamento, se applicabile, sulle Clausole Contrattuali Tipo della Commissione Europea.</p>` },

    { n: 11, id: "security", h: "Sicurezza",
      body: `<p>I dati locali sono in uno storage Core Data cifrato con la classe di protezione del file system iOS. In transito: TLS 1.3. Le password di account sono hashate con Argon2id. L'accesso al back-end è ristretto a un piccolo team nominale con MFA su chiavi hardware.</p>
<p>Nessun sistema è perfetto. Se rilevassimo una violazione di dati con rischio per te, ti informeremmo, e informeremmo l'autorità competente, entro 72 ore, come richiesto dalla legge.</p>` },

    { n: 12, id: "changes", h: "Modifiche a questa informativa",
      body: `<p>Possiamo aggiornare questa informativa se cambiano l'App o la legge. Versione, data di efficacia e nota di cosa è cambiato compaiono in alto. Per modifiche sostanziali (più dati raccolti o condivisi), te lo segnaliamo nell'App prima dell'efficacia.</p>` },
  ],
  contact: {
    "Email":      `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "Oggetto":    `«Richiesta privacy» è la più rapida.`,
    "Risposta":   `Entro 30 giorni.`,
    "Postale":    `Su richiesta — scrivi all'email qui sopra.`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   Português (Brasil)
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy["pt-BR"] = {
  eyebrow: "Privacidade",
  title: "Suas medidas são suas.",
  lede: "Soma foi feito em torno de uma promessa simples: os números que você anota ficam no seu iPhone. Esta página explica exatamente o que tratamos, o que jamais vemos, e o que você pode fazer com qualquer coisa disso.",
  effective: "22 de maio de 2026",
  updated: "22 de maio de 2026",
  version: "1.0",
  tldr: [
    "Suas medidas moram no seu iPhone. Nós não temos cópia.",
    "A sincronização com o Apple Health é opcional e pode ser revogada nos Ajustes do iOS.",
    "A Apple cobra as assinaturas. Nunca vemos seu cartão.",
    "Sem publicidade. Sem venda de dados. Analytics de terceiros desligado por padrão.",
    "Exporte tudo em CSV/PDF, ou apague tudo em dois toques."
  ],
  sections: [
    { n: 1, id: "who", h: "Quem somos",
      body: `<p>O Soma é operado por <strong>Pavlo Tanaiev</strong>, desenvolvedor independente (sem pessoa jurídica) — referida nesta política como «nós» ou «Soma». Somos o controlador dos dados pessoais tratados em conexão com o aplicativo iOS Soma (o «App») e a assinatura Soma+ (o «Serviço»).</p>
<p class="muted">Se precisar de endereço postal para solicitação formal, veja a seção Contato no rodapé.</p>` },

    { n: 2, id: "scope", h: "O que esta política cobre",
      body: `<p>Esta Política descreve como o App e o Serviço tratam dados pessoais. Não cobre nada fora do App — nem rastreadores de terceiros, nem sites que não operamos, nem suas conversas com médico ou treinador.</p>
<p>Ao instalar ou usar o App, você confirma ter lido esta política. Se discordar, pode desinstalar o App e apagar seus dados — veja <a href="#s-rights">Seus direitos</a> para apagar tudo antes.</p>` },

    { n: 3, id: "data", h: "Quais dados tratamos",
      body: `<h3>3.1 Dados que você nos dá diretamente</h3>
<ul>
  <li><strong>Perfil.</strong> Sexo atribuído ao nascimento (só para a ilustração anatômica e a fórmula da TMB), data de nascimento, altura, unidades (kg/lb, cm/in).</li>
  <li><strong>Medidas corporais.</strong> Peso, cintura, quadril, peito, bíceps, coxa, panturrilha, pescoço, % de gordura — com data/hora, no seu aparelho.</li>
  <li><strong>Metas.</strong> Peso-alvo, data-alvo, anotações opcionais.</li>
  <li><strong>Lembretes.</strong> O horário e o dia do resumo semanal que você escolher.</li>
  <li><strong>Credenciais de conta.</strong> Apenas se você criar uma conta — e-mail e hash da senha (nunca em texto puro). A conta é <em>opcional</em>.</li>
</ul>
<h3>3.2 Dados do Apple Health (opcional)</h3>
<p>Com sua permissão, lemos e gravamos no Apple Health, no seu aparelho, os seguintes tipos. O Apple Health fica no seu iPhone — nada passa pelos nossos servidores.</p>
<ul>
  <li>Altura (leitura)</li>
  <li>Peso / massa corporal (leitura e escrita)</li>
  <li>Percentual de gordura corporal (leitura e escrita)</li>
  <li>Massa magra, circunferência da cintura (leitura, quando disponível)</li>
</ul>
<p>Você pode revogar qualquer permissão a qualquer momento em <em>Ajustes do iOS → Privacidade e Segurança → Saúde → Soma</em>.</p>
<h3>3.3 Dados do Apple In-App Purchase</h3>
<p>Quando você assina o Soma+, a Apple nos envia um recibo assinado com status da assinatura, identificador da transação, data da compra original e status de renovação. <strong>Não recebemos número de cartão, endereço de cobrança nem dados de pagamento</strong> — a Apple cuida disso.</p>
<h3>3.4 Diagnósticos (personalizados ficam desligados por padrão)</h3>
<ul>
  <li><strong>Relatórios de falha.</strong> Em um crash recebemos stack trace, versão do iOS e modelo do aparelho. Sem dados pessoais anexos.</li>
  <li><strong>Eventos anônimos de produto.</strong> Contagens agregadas como «Quick Add aberto» — só se você ativar em <em>Perfil → Privacidade → Ajudar a melhorar o Soma</em>. Desligado por padrão.</li>
</ul>` },

    { n: 4, id: "why", h: "Por que tratamos (e em que base legal)",
      body: `<table>
  <thead><tr><th>Finalidade</th><th>Base legal (LGPD / GDPR)</th></tr></thead>
  <tbody>
    <tr><td>Executar o App no seu aparelho (gráficos, tendências, lembretes)</td><td>Execução de contrato — art. 7º V LGPD / art. 6(1)(b) GDPR</td></tr>
    <tr><td>Processar sua assinatura Soma+</td><td>Execução de contrato</td></tr>
    <tr><td>Ler/escrever no Apple Health</td><td>Consentimento específico — art. 7º I LGPD, revogável</td></tr>
    <tr><td>Receber relatórios de falha</td><td>Legítimo interesse em manter o App funcional — art. 7º IX LGPD</td></tr>
    <tr><td>Analytics anônimo (mediante consentimento)</td><td>Consentimento — art. 7º I LGPD</td></tr>
    <tr><td>Cumprir obrigações legais</td><td>Cumprimento de obrigação legal — art. 7º II LGPD</td></tr>
  </tbody>
</table>
<p>Medidas corporais e dados do Apple Health são <strong>dados pessoais sensíveis</strong> sob a LGPD. Só os tratamos com seu consentimento específico ou quando estritamente necessário a uma função solicitada por você.</p>` },

    { n: 5, id: "where", h: "Onde seus dados moram",
      body: `<p>Por padrão, tudo fica no seu iPhone num Core Data criptografado. Dados saem do aparelho apenas nestes casos.</p>
<ul>
  <li><strong>Sincronização com iCloud (opcional).</strong> Se ativada, o iOS sincroniza pelo seu iCloud privado. A Apple é operadora; dados criptografados em trânsito e em repouso. Não temos acesso.</li>
  <li><strong>Apple Health (opcional).</strong> Os dados andam entre o App e o Apple Health <em>somente no seu aparelho</em>. Não chegam aos nossos servidores.</li>
  <li><strong>Export CSV / PDF.</strong> O arquivo nasce no seu aparelho. O que fazer com ele é decisão sua.</li>
  <li><strong>Recibos de assinatura.</strong> Validados nos servidores da Apple; guardamos um registro anônimo (user ID, product ID, status, expiração) no nosso back-end em Frankfurt, Alemanha.</li>
  <li><strong>Conta (opcional).</strong> Se criada, e-mail e hash da senha moram no mesmo back-end da UE. As medidas não vão para lá.</li>
</ul>` },

    { n: 6, id: "share", h: "Com quem compartilhamos",
      body: `<p>Não vendemos nem alugamos dados. Nunca fizemos, nunca faremos. As únicas partes envolvidas são:</p>
<table>
  <thead><tr><th>Parte</th><th>O que recebe e por quê</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>Recibos de In-App Purchase (cobrança). Apple Health se ativado. Distribuição do App.</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>Hospedagem do back-end em Frankfurt — registros anônimos de recibos e e-mail de conta (se existir).</td></tr>
    <tr><td>Sentry GmbH</td><td>Diagnóstico de falhas — apenas stack traces anônimos.</td></tr>
    <tr><td>Autoridades</td><td>Somente mediante ordem judicial ou administrativa válida emitida por autoridade competente.</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "Por quanto tempo guardamos",
      body: `<ul>
  <li><strong>Dados no aparelho.</strong> Enquanto o App estiver instalado. Apagar em <em>Perfil → Privacidade → Apagar todos os dados</em>.</li>
  <li><strong>Conta.</strong> Até você apagar. Depois: removida dos sistemas ativos em 7 dias e dos backups em 30.</li>
  <li><strong>Registros de assinatura.</strong> Durante a vigência mais o prazo exigido pela legislação fiscal do vendedor registrado (em geral até 10 anos para nota — anônimos para nós).</li>
  <li><strong>Logs de falha.</strong> 90 dias e depois apagados.</li>
</ul>` },

    { n: 8, id: "rights", h: "Seus direitos",
      body: `<p>Onde quer que você more, você tem controle real sobre seus dados. Na LGPD, GDPR (UE/UK), APPI (Japão), PIPA (Coreia do Sul), KVKK (Turquia) ou CCPA/CPRA (Califórnia), os direitos abaixo são expressos — e tratamos todo mundo igual, em qualquer lugar.</p>
<ul>
  <li><strong>Confirmação e acesso</strong> — saber se tratamos seus dados e obter uma cópia.</li>
  <li><strong>Correção</strong> — corrigir o que está errado.</li>
  <li><strong>Anonimização, bloqueio ou eliminação</strong> — o caminho mais rápido é <em>Perfil → Privacidade → Apagar todos os dados</em>.</li>
  <li><strong>Portabilidade</strong> — receber seus dados em formato legível (o export CSV já faz isso).</li>
  <li><strong>Revogar consentimento</strong> — a qualquer tempo, sem efeito retroativo.</li>
  <li><strong>Informação sobre compartilhamentos</strong> — listada na tabela acima.</li>
  <li><strong>Reclamar à ANPD</strong> (ou autoridade local). Esperamos que fale primeiro com a gente.</li>
</ul>
<p>Para exercer, escreva para <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>. Respondemos em até 15 dias (LGPD).</p>` },

    { n: 9, id: "children", h: "Crianças e adolescentes",
      body: `<p>O Soma é para usuários a partir de <strong>13 anos</strong>. Conforme a LGPD, o tratamento de dados de crianças (até 12) só ocorre com consentimento específico e em destaque dado por pelo menos um dos pais ou responsável legal. Adolescentes (13–17) devem usar o App com supervisão.</p>
<p>Não coletamos dados de crianças menores de 13 conscientemente. Se acreditar que uma criança forneceu dados, escreva-nos: vamos apagar.</p>` },

    { n: 10, id: "intl", h: "Transferências internacionais",
      body: `<p>Nosso back-end fica na UE (Frankfurt, Alemanha). Ao se comunicar com serviços Apple (App Store, iCloud, Apple Health), dados podem ser tratados nos EUA ou em outros países sob as salvaguardas da Apple. Para transferências do EEE/UK a países terceiros aplicamos, quando cabível, as Cláusulas Contratuais Padrão da Comissão Europeia.</p>` },

    { n: 11, id: "security", h: "Segurança",
      body: `<p>Dados locais ficam em Core Data criptografado, na classe de proteção de arquivos do iOS. Em trânsito, TLS 1.3. Senhas de conta são hashed com Argon2id. O acesso ao back-end é restrito a um pequeno time nomeado com MFA por chaves físicas.</p>
<p>Nenhum sistema é perfeito. Se detectarmos incidente envolvendo seus dados, notificaremos você e a ANPD em prazo razoável conforme a LGPD.</p>` },

    { n: 12, id: "changes", h: "Mudanças nesta política",
      body: `<p>Podemos atualizar esta política quando o App ou a lei mudarem. Versão, data e um resumo das mudanças aparecem no topo. Para mudanças materiais (mais coleta ou compartilhamento), avisamos dentro do App antes de a mudança entrar em vigor.</p>` },
  ],
  contact: {
    "E-mail":   `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "Assunto":  `«Pedido de privacidade» funciona melhor.`,
    "Resposta": `Em até 15 dias.`,
    "Endereço": `Disponível mediante solicitação — escreva para o e-mail acima.`,
    "DPO":      `Encarregado de dados (DPO): Pavlo Tanaiev — pavlo.tanaiev@gmail.com.`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   Polski
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy.pl = {
  eyebrow: "Prywatność",
  title: "Twoje pomiary należą do Ciebie.",
  lede: "Soma działa według jednej prostej obietnicy: liczby, które wpisujesz, zostają na Twoim iPhone. Ta strona dokładnie wyjaśnia, co przetwarzamy, czego nigdy nie widzimy i co możesz z tym zrobić.",
  effective: "22 maja 2026",
  updated: "22 maja 2026",
  version: "1.0",
  tldr: [
    "Twoje pomiary żyją na Twoim iPhone. My nie mamy kopii.",
    "Synchronizacja z Apple Health jest opcjonalna i odwołalna w Ustawieniach iOS.",
    "Subskrypcje rozlicza Apple. Nigdy nie widzimy Twojej karty.",
    "Brak reklam. Brak sprzedaży danych. Analityka zewnętrzna domyślnie wyłączona.",
    "Wyeksportuj wszystko do CSV/PDF lub usuń wszystko dwoma kliknięciami."
  ],
  sections: [
    { n: 1, id: "who", h: "Kim jesteśmy",
      body: `<p>Soma jest prowadzony przez <strong>Pavlo Tanaiev</strong>, niezależny deweloper (bez podmiotu gospodarczego) — zwany dalej „my" lub „Soma". Jesteśmy administratorem danych osobowych przetwarzanych w związku z aplikacją iOS Soma („Aplikacja") i subskrypcją Soma+ („Usługa").</p>
<p class="muted">Adres pocztowy do formalnych wniosków znajdziesz w sekcji Kontakt na dole strony.</p>` },

    { n: 2, id: "scope", h: "Co obejmuje ta polityka",
      body: `<p>Polityka opisuje, jak Aplikacja i Usługa przetwarzają dane osobowe. Nie dotyczy niczego poza Aplikacją — ani zewnętrznych trackerów, ani stron, których nie prowadzimy, ani Twoich rozmów z lekarzem czy trenerem.</p>
<p>Instalując lub używając Aplikacji potwierdzasz, że zapoznałeś/aś się z polityką. Jeśli się nie zgadzasz, możesz odinstalować Aplikację i usunąć dane — patrz <a href="#s-rights">Twoje prawa</a>, aby wyczyścić wszystko najpierw.</p>` },

    { n: 3, id: "data", h: "Jakie dane przetwarzamy",
      body: `<h3>3.1 Dane, które dajesz nam wprost</h3>
<ul>
  <li><strong>Profil.</strong> Płeć przypisana przy urodzeniu (tylko do anatomicznej ilustracji i wzoru BMR), data urodzenia, wzrost, jednostki (kg/lb, cm/in).</li>
  <li><strong>Pomiary ciała.</strong> Waga, talia, biodra, klatka, biceps, udo, łydka, szyja, % tłuszczu — z znacznikiem czasu, zapisywane na Twoim urządzeniu.</li>
  <li><strong>Cele.</strong> Cel wagowy, data, opcjonalne notatki.</li>
  <li><strong>Przypomnienia.</strong> Wybrana przez Ciebie godzina i dzień tygodniowego podsumowania.</li>
  <li><strong>Konto.</strong> Tylko jeśli założysz konto — email i hash hasła (nigdy w postaci jawnej). Konto jest <em>opcjonalne</em>.</li>
</ul>
<h3>3.2 Dane z Apple Health (opcjonalnie)</h3>
<p>Za Twoją zgodą czytamy i zapisujemy w Apple Health na Twoim urządzeniu poniższe typy danych. Apple Health pozostaje na Twoim iPhone — nic nie idzie przez nasze serwery.</p>
<ul>
  <li>Wzrost (odczyt)</li>
  <li>Masa ciała (odczyt i zapis)</li>
  <li>Procent tkanki tłuszczowej (odczyt i zapis)</li>
  <li>Beztłuszczowa masa ciała, obwód talii (odczyt, jeśli dostępne)</li>
</ul>
<p>Każdą zgodę możesz cofnąć w dowolnym momencie w <em>Ustawienia iOS → Prywatność i bezpieczeństwo → Zdrowie → Soma</em>.</p>
<h3>3.3 Dane z Apple In-App Purchase</h3>
<p>Przy zakupie subskrypcji Soma+ Apple przesyła nam podpisany paragon ze statusem subskrypcji, identyfikatorem transakcji, datą pierwszego zakupu i statusem odnowienia. <strong>Nigdy nie dostajemy numeru karty, adresu rozliczeniowego ani danych płatniczych</strong> — Apple zajmuje się tym całkowicie.</p>
<h3>3.4 Dane diagnostyczne (spersonalizowane: domyślnie wyłączone)</h3>
<ul>
  <li><strong>Raporty awarii.</strong> Po awarii otrzymujemy stack trace, wersję iOS i model urządzenia. Bez danych osobowych.</li>
  <li><strong>Anonimowe zdarzenia produktowe.</strong> Zagregowane liczniki w stylu „otwarto Quick Add" — wyłącznie po włączeniu w <em>Profil → Prywatność → Pomóż ulepszyć Soma</em>. Domyślnie wyłączone.</li>
</ul>` },

    { n: 4, id: "why", h: "Dlaczego przetwarzamy (i na jakiej podstawie)",
      body: `<table>
  <thead><tr><th>Cel</th><th>Podstawa prawna (RODO)</th></tr></thead>
  <tbody>
    <tr><td>Działanie Aplikacji na Twoim urządzeniu (wykresy, trendy, przypomnienia)</td><td>Wykonanie umowy — art. 6 ust. 1 lit. b</td></tr>
    <tr><td>Obsługa subskrypcji Soma+</td><td>Wykonanie umowy — art. 6 ust. 1 lit. b</td></tr>
    <tr><td>Odczyt/zapis w Apple Health</td><td>Wyraźna zgoda — art. 9 ust. 2 lit. a, odwołalna</td></tr>
    <tr><td>Raporty awarii</td><td>Uzasadniony interes — art. 6 ust. 1 lit. f</td></tr>
    <tr><td>Anonimowa analityka produktowa (za zgodą)</td><td>Zgoda — art. 6 ust. 1 lit. a</td></tr>
    <tr><td>Realizacja obowiązków prawnych</td><td>Obowiązek prawny — art. 6 ust. 1 lit. c</td></tr>
  </tbody>
</table>
<p>Pomiary ciała i dane z Apple Health to <strong>dane dotyczące zdrowia</strong> w rozumieniu art. 9 RODO. Przetwarzamy je wyłącznie za wyraźną zgodą lub gdy jest to ściśle niezbędne do funkcji, o którą poprosiłeś/aś.</p>` },

    { n: 5, id: "where", h: "Gdzie żyją Twoje dane",
      body: `<p>Domyślnie wszystko pozostaje na Twoim iPhone w zaszyfrowanym Core Data. Dane opuszczają urządzenie tylko w poniższych przypadkach.</p>
<ul>
  <li><strong>Synchronizacja z iCloud (opcjonalna).</strong> Jeśli włączysz, iOS synchronizuje przez Twój prywatny iCloud. Apple jest podmiotem przetwarzającym; dane szyfrowane w tranzycie i w spoczynku. My nie mamy dostępu.</li>
  <li><strong>Apple Health (opcjonalnie).</strong> Dane przepływają pomiędzy Aplikacją a Apple Health <em>tylko na Twoim urządzeniu</em>. Nie trafiają na nasze serwery.</li>
  <li><strong>Eksport CSV / PDF.</strong> Plik powstaje na Twoim urządzeniu. Ty decydujesz, co dalej.</li>
  <li><strong>Paragony subskrypcji.</strong> Walidowane na serwerach Apple; przechowujemy anonimowy rekord (user ID, product ID, status, data wygaśnięcia) na naszym backendzie we Frankfurcie.</li>
  <li><strong>Konto (opcjonalne).</strong> Jeśli założone, email i hash hasła żyją na tym samym backendzie w UE. Pomiary tam nie trafiają.</li>
</ul>` },

    { n: 6, id: "share", h: "Z kim się dzielimy",
      body: `<p>Nie sprzedajemy ani nie wynajmujemy danych. Nigdy. Jedyne zaangażowane strony to:</p>
<table>
  <thead><tr><th>Podmiot</th><th>Co dostaje i po co</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>Paragony In-App Purchase (rozliczenia). Apple Health, jeśli włączysz. Dystrybucja Aplikacji.</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>Hosting backendu we Frankfurcie — anonimowe rekordy paragonów i email konta (jeśli istnieje).</td></tr>
    <tr><td>Sentry GmbH</td><td>Diagnostyka awarii — wyłącznie anonimowe stack trace.</td></tr>
    <tr><td>Organy publiczne</td><td>Tylko na ważnej podstawie prawnej od właściwego sądu lub regulatora.</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "Jak długo przechowujemy",
      body: `<ul>
  <li><strong>Dane na urządzeniu.</strong> Dopóki Aplikacja jest zainstalowana. Czyszczenie: <em>Profil → Prywatność → Usuń wszystkie dane</em>.</li>
  <li><strong>Konto.</strong> Do momentu usunięcia. Po: usunięcie z aktywnych systemów w 7 dni, z kopii zapasowych w 30 dni.</li>
  <li><strong>Rekordy subskrypcji.</strong> Przez czas trwania subskrypcji plus okres wymagany prawem podatkowym sprzedawcy zarejestrowanego (zwykle do 10 lat dla faktur — dla nas anonimowe).</li>
  <li><strong>Logi awarii.</strong> 90 dni, potem usuwane.</li>
</ul>` },

    { n: 8, id: "rights", h: "Twoje prawa",
      body: `<p>Gdziekolwiek mieszkasz, masz realną kontrolę nad swoimi danymi. W UE, UK, EOG, Szwajcarii, Brazylii (LGPD), Japonii (APPI), Korei Płd. (PIPA), Turcji (KVKK) lub Kalifornii (CCPA/CPRA) są to wyraźne prawa — wszystkich traktujemy tak samo.</p>
<ul>
  <li><strong>Dostęp</strong> — kopia danych, które o Tobie mamy.</li>
  <li><strong>Sprostowanie</strong> — poprawienie błędów.</li>
  <li><strong>Usunięcie</strong> — najszybciej przez <em>Profil → Prywatność → Usuń wszystkie dane</em>.</li>
  <li><strong>Ograniczenie / sprzeciw</strong> — wobec niektórych operacji lub przetwarzania na podstawie uzasadnionego interesu.</li>
  <li><strong>Przenoszenie</strong> — w formacie nadającym się do odczytu maszynowego (eksport CSV w Aplikacji).</li>
  <li><strong>Cofnięcie zgody</strong> — w dowolnym momencie, bez wpływu na przeszłość.</li>
  <li><strong>Skarga</strong> — do organu nadzorczego (w Polsce: PUODO). Liczymy, że najpierw napiszesz do nas.</li>
</ul>
<p>Pisz na <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>. Odpowiadamy w ciągu 30 dni.</p>` },

    { n: 9, id: "children", h: "Dzieci",
      body: `<p>Soma jest dla użytkowników w wieku <strong>13 lat i starszych</strong>. W Polsce wiek zgody cyfrowej to 16 lat — poniżej tej granicy zgoda musi być wyrażona przez rodzica lub opiekuna prawnego.</p>
<p>Świadomie nie zbieramy danych od dzieci poniżej 13 lat. Jeśli sądzisz, że dziecko podało dane, napisz do nas — usuniemy je.</p>` },

    { n: 10, id: "intl", h: "Transfery międzynarodowe",
      body: `<p>Nasz backend znajduje się w UE (Frankfurt). Komunikacja z usługami Apple (App Store, iCloud, Apple Health) może oznaczać przetwarzanie w USA lub innych krajach na warunkach Apple. Do transferów z EOG/UK do państw trzecich stosujemy, gdy to potrzebne, Standardowe Klauzule Umowne Komisji Europejskiej.</p>` },

    { n: 11, id: "security", h: "Bezpieczeństwo",
      body: `<p>Dane lokalne w zaszyfrowanym Core Data w klasie ochrony plików iOS. W tranzycie TLS 1.3. Hasła konta są hashowane Argon2id. Dostęp do backendu ograniczony do wąskiego, imiennego zespołu z MFA na kluczach sprzętowych.</p>
<p>Żaden system nie jest doskonały. W razie naruszenia ochrony danych powiadomimy Ciebie i organ w ciągu 72 godzin, zgodnie z RODO.</p>` },

    { n: 12, id: "changes", h: "Zmiany w tej polityce",
      body: `<p>Możemy aktualizować politykę wraz ze zmianami Aplikacji lub prawa. Wersja, data wejścia i krótkie streszczenie zmian są na górze strony. O istotnych zmianach (rozszerzenie zbierania lub udostępniania) poinformujemy w Aplikacji zanim wejdą w życie.</p>` },
  ],
  contact: {
    "Email":      `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "Temat":      `„Wniosek o prywatność" — najszybciej.`,
    "Odpowiedź":  `W ciągu 30 dni.`,
    "Adres":      `Na żądanie — pisz na adres e-mail powyżej.`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   Türkçe
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy.tr = {
  eyebrow: "Gizlilik",
  title: "Ölçümleriniz size aittir.",
  lede: "Soma tek bir basit söz üzerine kurulu: yazdığınız sayılar iPhone'unuzda kalır. Bu sayfa tam olarak neyi işlediğimizi, neyi asla görmediğimizi ve bunlarla ne yapabileceğinizi anlatır.",
  effective: "22 Mayıs 2026",
  updated: "22 Mayıs 2026",
  version: "1.0",
  tldr: [
    "Ölçümleriniz iPhone'unuzda yaşar. Bizde kopyası yok.",
    "Apple Health senkronizasyonu opsiyonel; iOS Ayarları'ndan iptal edilebilir.",
    "Abonelikleri Apple faturalandırır. Kartınızı asla görmeyiz.",
    "Reklam yok. Veri satışı yok. Üçüncü taraf analitik varsayılan olarak kapalı.",
    "Her şeyi CSV/PDF olarak dışa aktarın veya iki dokunuşla silin."
  ],
  sections: [
    { n: 1, id: "who", h: "Biz kimiz",
      body: `<p>Soma, <strong>Pavlo Tanaiev</strong>, bağımsız geliştirici (şirket tüzel kişiliği yoktur) tarafından işletilmektedir — bu metinde «biz» veya «Soma». Soma iOS uygulaması («Uygulama») ve Soma+ aboneliği («Hizmet») ile bağlantılı kişisel verilerin <em>veri sorumlusuyuz</em>.</p>
<p class="muted">Resmi talep için posta adresine sayfanın altındaki İletişim bölümünden ulaşabilirsiniz.</p>` },

    { n: 2, id: "scope", h: "Bu politika neyi kapsar",
      body: `<p>Bu Gizlilik Politikası, Uygulamanın ve Hizmetin kişisel verileri nasıl işlediğini açıklar. Uygulama dışındaki şeyleri — üçüncü taraf takipçiler, işletmediğimiz web siteleri veya doktor/koç ile yazışmalarınızı — kapsamaz.</p>
<p>Uygulamayı yükleyerek veya kullanarak bu politikayı okuduğunuzu kabul edersiniz. Kabul etmiyorsanız Uygulamayı kaldırabilir, verilerinizi silebilirsiniz — önce her şeyi temizlemek için bkz. <a href="#s-rights">Haklarınız</a>.</p>` },

    { n: 3, id: "data", h: "Hangi verileri işliyoruz",
      body: `<h3>3.1 Doğrudan bize verdikleriniz</h3>
<ul>
  <li><strong>Profil.</strong> Doğumda atanan cinsiyet (yalnızca anatomik illüstrasyon ve BMR formülü için), doğum tarihi, boy, birimler (kg/lb, cm/in).</li>
  <li><strong>Vücut ölçümleri.</strong> Kilo, bel, kalça, göğüs, pazı, uyluk, baldır, boyun, yağ %'si — zaman damgalı, cihazınızda saklanır.</li>
  <li><strong>Hedefler.</strong> Hedef kilo, hedef tarih, opsiyonel notlar.</li>
  <li><strong>Hatırlatıcılar.</strong> Seçtiğiniz günün saati ve haftalık özet günü.</li>
  <li><strong>Hesap bilgileri.</strong> Yalnızca hesap oluşturursanız — e-posta ve şifre hash'i (asla düz metin şifre tutmayız). Hesap <em>isteğe bağlıdır</em>.</li>
</ul>
<h3>3.2 Apple Health'ten (isteğe bağlı)</h3>
<p>İzin verirseniz, cihazınızda Apple Health'ten okur ve ona yazarız. Apple Health iPhone'unuzda kalır — sunucularımıza aktarılmaz.</p>
<ul>
  <li>Boy (okuma)</li>
  <li>Vücut kütlesi / kilo (okuma ve yazma)</li>
  <li>Vücut yağ yüzdesi (okuma ve yazma)</li>
  <li>Yağsız vücut kütlesi, bel çevresi (mevcutsa okuma)</li>
</ul>
<p>İzinleri istediğiniz an <em>iOS Ayarları → Gizlilik ve Güvenlik → Sağlık → Soma</em>'den iptal edebilirsiniz.</p>
<h3>3.3 Apple In-App Purchase'tan</h3>
<p>Soma+ aboneliğinde Apple bize abonelik durumunu doğrulayan imzalı bir fiş, işlem kimliği, ilk satın alma tarihi ve yenileme durumu gönderir. <strong>Kart numaranızı, fatura adresinizi veya ödeme bilgilerinizi asla almayız</strong> — bunları Apple yönetir.</p>
<h3>3.4 Tanılama verileri (kişiselleştirilmiş veriler varsayılan kapalı)</h3>
<ul>
  <li><strong>Çökme raporları.</strong> Çökmede yığın izi, iOS sürümü ve cihaz modeli gelir. Hiçbir kişisel veri eklenmez.</li>
  <li><strong>Anonim ürün olayları.</strong> «Quick Add açıldı» gibi toplu sayımlar — sadece <em>Profil → Gizlilik → Soma'yi iyileştirmeye yardım et</em> bölümünden açarsanız. Varsayılan kapalı.</li>
</ul>` },

    { n: 4, id: "why", h: "Neden işliyoruz (ve hangi hukuki dayanakla)",
      body: `<table>
  <thead><tr><th>Amaç</th><th>Hukuki dayanak (KVKK m.5 / GDPR md.6)</th></tr></thead>
  <tbody>
    <tr><td>Uygulamayı cihazınızda çalıştırma (grafikler, trendler, hatırlatıcılar)</td><td>Sözleşmenin ifası</td></tr>
    <tr><td>Soma+ aboneliğini işleme</td><td>Sözleşmenin ifası</td></tr>
    <tr><td>Apple Health'ten okuma/yazma</td><td>Açık rıza (KVKK m.6/3, GDPR md.9(2)(a)) — iptal edilebilir</td></tr>
    <tr><td>Çökme raporları alma</td><td>Meşru menfaat — Uygulamanın çalışır kalması</td></tr>
    <tr><td>Anonim ürün analitiği (onayla)</td><td>Açık rıza</td></tr>
    <tr><td>Hukuki taleplere yanıt</td><td>Kanuni yükümlülük</td></tr>
  </tbody>
</table>
<p>Vücut ölçümleri ve Apple Health verileri KVKK ve GDPR kapsamında <strong>sağlığa ilişkin özel nitelikli kişisel veridir</strong>. Yalnızca açık rıza ile veya talep ettiğiniz bir özellik için kesinlikle gerekli olduğunda işleriz.</p>` },

    { n: 5, id: "where", h: "Verileriniz nerede yaşar",
      body: `<p>Varsayılan olarak her şey iPhone'unuzda şifreli Core Data deposunda kalır. Veriler yalnızca aşağıdaki durumlarda cihazdan çıkar.</p>
<ul>
  <li><strong>iCloud senkronizasyonu (opsiyonel).</strong> Açarsanız iOS, yerel depoyu özel iCloud hesabınız üzerinden senkronlar. Apple veri işleyendir; aktarımda ve depolamada şifrelidir. Bizim erişimimiz yoktur.</li>
  <li><strong>Apple Health (opsiyonel).</strong> Veriler Uygulama ile Apple Health arasında <em>yalnızca cihazınızda</em> akar. Sunucularımıza ulaşmaz.</li>
  <li><strong>CSV / PDF dışa aktarma.</strong> Dosya cihazınızda oluşur. Ne yapacağınıza siz karar verirsiniz.</li>
  <li><strong>Abonelik fişleri.</strong> Apple sunucularında doğrulanır; Frankfurt'taki arka uçumuzda anonim bir kayıt (user ID, product ID, durum, bitiş) tutarız.</li>
  <li><strong>Hesap (opsiyonel).</strong> Oluşturursanız e-posta ve şifre hash'i aynı AB arka ucunda yaşar. Ölçümler oraya gönderilmez.</li>
</ul>` },

    { n: 6, id: "share", h: "Kiminle paylaşıyoruz",
      body: `<p>Veri satmıyor veya kiralamıyoruz. Hiç yapmadık, yapmayacağız. Yer alan tek taraflar:</p>
<table>
  <thead><tr><th>Taraf</th><th>Ne alır, neden</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>In-App Purchase fişleri (faturalandırma). Açtıysanız Apple Health. Uygulama dağıtımı.</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>Frankfurt'taki arka ucun barındırılması — anonim fiş kayıtları ve varsa hesap e-postası.</td></tr>
    <tr><td>Sentry GmbH</td><td>Çökme tanılama — yalnızca anonim yığın izleri.</td></tr>
    <tr><td>Yetkili merciler</td><td>Yalnızca yetkili mahkeme veya regülatörün geçerli yasal emri ile.</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "Ne kadar süre saklarız",
      body: `<ul>
  <li><strong>Cihazdaki veriler.</strong> Uygulama yüklü kaldıkça. Silme: <em>Profil → Gizlilik → Tüm verileri sil</em>.</li>
  <li><strong>Hesap.</strong> Silene kadar. Sonrasında: aktif sistemlerden 7 gün, yedeklerden 30 gün içinde kaldırılır.</li>
  <li><strong>Abonelik kayıtları.</strong> Abonelik süresi boyunca ve kayıtlı satıcının yerel vergi mevzuatının gerektirdiği süre (genelde faturalar için 10 yıla kadar — bizim için anonim).</li>
  <li><strong>Çökme günlükleri.</strong> 90 gün sonra silinir.</li>
</ul>` },

    { n: 8, id: "rights", h: "Haklarınız",
      body: `<p>Nerede yaşarsanız yaşayın verileriniz üzerinde gerçek kontrolünüz var. Türkiye'de (KVKK), AB/UK'da (GDPR), Brezilya'da (LGPD), Japonya'da (APPI), Güney Kore'de (PIPA) veya California'da (CCPA/CPRA) bunlar açıkça yasal haklardır — biz herkese aynı şekilde davranırız.</p>
<ul>
  <li><strong>Bilgi edinme</strong> — verilerinizin işlenip işlenmediğini öğrenme, kopyasını alma.</li>
  <li><strong>Düzeltme</strong> — yanlış olanı düzelttirme.</li>
  <li><strong>Silme veya yok etme</strong> — en hızlı yol: <em>Profil → Gizlilik → Tüm verileri sil</em>.</li>
  <li><strong>Kısıtlama / itiraz</strong> — belirli işlemeleri sınırlama veya meşru menfaate dayalı işlemeye itiraz.</li>
  <li><strong>Aktarılabilirlik</strong> — makine okunabilir biçimde alma (Uygulamadaki CSV dışa aktarma).</li>
  <li><strong>Açık rızayı geri alma</strong> — istediğiniz an; geçmiş işlemeye etkisi yoktur.</li>
  <li><strong>Şikayet</strong> — Türkiye'de Kişisel Verileri Koruma Kurulu'na (KVKK Kurumu). Önce bize gelmenizi umarız.</li>
</ul>
<p>Talepleriniz için: <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>. 30 gün içinde yanıtlarız.</p>` },

    { n: 9, id: "children", h: "Çocuklar",
      body: `<p>Soma <strong>13 yaş ve üzeri</strong> kullanıcılar içindir. Türkiye'de 18 yaş altı kullanıcıların veli/vasi onayı ile kullanması önerilir.</p>
<p>Bilerek 13 yaş altı çocuklardan veri toplamayız. Bir çocuğun veri sağladığına inanıyorsanız bize yazın, sileriz.</p>` },

    { n: 10, id: "intl", h: "Uluslararası aktarımlar",
      body: `<p>Arka ucumuz AB'dedir (Frankfurt, Almanya). Apple hizmetleriyle (App Store, iCloud, Apple Health) iletişimde veriler Apple'ın güvenceleriyle ABD veya diğer ülkelerde işlenebilir. AEA/UK'dan üçüncü ülkelere aktarımlar için uygun olduğunda Avrupa Komisyonu Standart Sözleşme Hükümlerine dayanırız.</p>` },

    { n: 11, id: "security", h: "Güvenlik",
      body: `<p>Yerel veriler iOS dosya koruma sınıfı altında şifreli Core Data'da. Aktarımda TLS 1.3. Hesap şifreleri Argon2id ile hash'lenir. Arka uca erişim, donanım anahtarlı MFA kullanan küçük ve adlı bir ekibe sınırlıdır.</p>
<p>Hiçbir sistem kusursuz değildir. Sizin için risk yaratan bir veri ihlali tespit edersek yasaların gerektirdiği şekilde size ve KVKK Kurulu'na 72 saat içinde bildiririz.</p>` },

    { n: 12, id: "changes", h: "Bu politikadaki değişiklikler",
      body: `<p>Uygulama veya mevzuat değiştikçe politikayı güncelleyebiliriz. Sürüm, yürürlük tarihi ve neyin değiştiğine dair kısa bir not sayfanın en üstündedir. Esaslı değişiklikleri (topladığımızı veya paylaştığımızı genişleten) yürürlüğe girmeden önce Uygulama içinde size bildiririz.</p>` },
  ],
  contact: {
    "E-posta":      `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "Konu":         `«Gizlilik talebi» en hızlı çözüm.`,
    "Yanıt süresi": `30 gün içinde.`,
    "Adres":        `Talep üzerine — yukarıdaki e-postaya yazın.`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   日本語
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy.ja = {
  eyebrow: "プライバシー",
  title: "あなたの計測値は、あなたのものです。",
  lede: "Soma は、たったひとつのシンプルな約束のうえに作られています — 書き留めた数字は iPhone のなかに留まる。このページでは、当社が何を取り扱い、何を絶対に見ないのか、そしてそれらに対して何ができるかを正確に説明します。",
  effective: "2026年5月22日",
  updated: "2026年5月22日",
  version: "1.0",
  tldr: [
    "計測値はあなたの iPhone のなかに保管され、当社にはコピーがありません。",
    "Apple Health 連携は任意で、iOS の設定からいつでも取り消せます。",
    "サブスクリプションの課金は Apple が行います。クレジットカード情報を当社が見ることはありません。",
    "広告なし。データ販売なし。第三者アナリティクスは初期状態でオフです。",
    "すべてを CSV/PDF で書き出すことも、2 タップですべて消去することもできます。"
  ],
  sections: [
    { n: 1, id: "who", h: "事業者",
      body: `<p>Soma は <strong>Pavlo Tanaiev</strong>（個人開発者・法人格なし）により運営され、本ポリシーでは「当社」「Soma」と表記します。当社は、Soma iOS アプリ（「本アプリ」）および Soma+ サブスクリプション（「本サービス」）に関連して取り扱われる個人情報の<em>管理者</em>です。</p>
<p class="muted">正式な請求に必要な住所はページ末尾の「お問い合わせ」をご参照ください。</p>` },

    { n: 2, id: "scope", h: "本ポリシーの適用範囲",
      body: `<p>本ポリシーは本アプリおよび本サービスにおける個人情報の取扱いを定めるものであり、本アプリ外の事項 — 第三者のフィットネストラッカー、当社が運営しないウェブサイト、医師やコーチとのやり取り — には適用されません。</p>
<p>本アプリをインストールまたは利用することにより、本ポリシーをお読みになったものとみなされます。同意できない場合は本アプリを削除し、データを消去してください — その手順は <a href="#s-rights">あなたの権利</a> をご覧ください。</p>` },

    { n: 3, id: "data", h: "取り扱う情報",
      body: `<h3>3.1 あなたから直接ご提供いただく情報</h3>
<ul>
  <li><strong>プロフィール</strong> — 出生時に割り当てられた性別（解剖学イラストと基礎代謝の式の選択にのみ使用）、生年月日、身長、単位（kg/lb、cm/in）。</li>
  <li><strong>身体測定値</strong> — 体重、ウエスト、ヒップ、胸、上腕、太もも、ふくらはぎ、首、体脂肪率 — 各記録はタイムスタンプ付きで端末に保存。</li>
  <li><strong>目標</strong> — 目標体重、目標日、任意のメモ。</li>
  <li><strong>リマインダー</strong> — 通知の時刻と週次サマリーの曜日。</li>
  <li><strong>アカウント情報</strong> — アカウントを作成された場合のみ、メールアドレスとパスワードのハッシュ（平文では保管しません）。アカウントは<em>任意</em>です。</li>
</ul>
<h3>3.2 Apple Health からの情報（任意）</h3>
<p>許可をいただいた場合のみ、端末内の Apple Health に対し以下のデータタイプを読み書きします。Apple Health のデータは iPhone 内に留まり、当社サーバーを経由しません。</p>
<ul>
  <li>身長（読取）</li>
  <li>体重 / 体組成（読取・書込）</li>
  <li>体脂肪率（読取・書込）</li>
  <li>除脂肪量、ウエスト周囲（利用可能な場合の読取）</li>
</ul>
<p>許可は <em>iOS の設定 → プライバシーとセキュリティ → ヘルスケア → Soma</em> でいつでも取り消せます。</p>
<h3>3.3 Apple In-App Purchase からの情報</h3>
<p>Soma+ をご購読いただくと、Apple から購読状況を示す署名付きレシート、取引識別子、初回購入日、更新ステータスが届きます。<strong>クレジットカード番号、請求先住所、その他の支払情報を当社が受け取ることはありません</strong>。すべて Apple が処理します。</p>
<h3>3.4 診断情報（パーソナライズされたものは既定でオフ）</h3>
<ul>
  <li><strong>クラッシュレポート</strong> — クラッシュ発生時、スタックトレース、iOS バージョン、デバイスモデルを受領します。個人を特定する情報は付随しません。</li>
  <li><strong>匿名のプロダクトイベント</strong> — 「Quick Add を開いた」等の集計値で、<em>プロフィール → プライバシー → Soma の改善に協力</em> でオンにした場合に限り取得。既定はオフです。</li>
</ul>` },

    { n: 4, id: "why", h: "取り扱う目的と法的根拠",
      body: `<table>
  <thead><tr><th>目的</th><th>法的根拠（GDPR／個情法）</th></tr></thead>
  <tbody>
    <tr><td>本アプリを端末で実行（グラフ、トレンド、リマインダー）</td><td>契約の履行</td></tr>
    <tr><td>Soma+ の購読処理</td><td>契約の履行</td></tr>
    <tr><td>Apple Health からの読み書き</td><td>明示的同意 — 撤回可能</td></tr>
    <tr><td>クラッシュレポートの受領</td><td>本アプリ稼働維持の正当な利益</td></tr>
    <tr><td>匿名のプロダクト分析（オプトイン時）</td><td>同意</td></tr>
    <tr><td>法的請求への対応</td><td>法的義務</td></tr>
  </tbody>
</table>
<p>身体測定値および Apple Health のデータは、GDPR 第9条の<strong>健康に関するデータ</strong>であり、日本の個人情報保護法上の<strong>要配慮個人情報</strong>に該当する場合があります。明示的同意がある場合、または依頼を受けた機能の提供に厳に必要な場合に限り取り扱います。</p>` },

    { n: 5, id: "where", h: "情報の保存場所",
      body: `<p>初期状態ではすべて iPhone 内の暗号化された Core Data ストアに保管されます。データが端末を離れるのは以下の場合のみです。</p>
<ul>
  <li><strong>iCloud 同期（任意）</strong> — オンにすると iOS があなた個人の iCloud を介してローカルストアを同期します。Apple が処理者であり、データは通信時・保管時とも暗号化されます。当社はアクセスしません。</li>
  <li><strong>Apple Health（任意）</strong> — 本アプリと Apple Health 間でのデータの行き来は<em>端末内のみ</em>で完結し、当社サーバーへは届きません。</li>
  <li><strong>CSV / PDF 書き出し</strong> — 端末で生成されます。その後の取り扱いはあなた次第です。</li>
  <li><strong>購読レシート</strong> — Apple のサーバーで検証され、ドイツ・フランクフルトの当社バックエンドに匿名レコード（user ID、product ID、状態、期限）を保管します。</li>
  <li><strong>アカウント（任意）</strong> — 作成された場合、メールアドレスとパスワードハッシュが同じ EU バックエンドに保管されます。測定値は送信されません。</li>
</ul>` },

    { n: 6, id: "share", h: "第三者提供",
      body: `<p>当社はデータを販売・貸与しません。今後もしません。関与するのは以下のみです。</p>
<table>
  <thead><tr><th>提供先</th><th>受領内容と目的</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>In-App Purchase のレシート（課金）。許可された場合の Apple Health。本アプリの配信。</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>フランクフルトのバックエンド運用 — 匿名のレシートレコードおよびアカウントメール（作成時）。</td></tr>
    <tr><td>Sentry GmbH</td><td>クラッシュ診断 — 匿名のスタックトレースのみ。</td></tr>
    <tr><td>公的機関</td><td>権限ある裁判所・規制機関の有効な法的命令に基づく場合のみ。</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "保存期間",
      body: `<ul>
  <li><strong>端末内データ</strong> — 本アプリがインストールされている間。<em>プロフィール → プライバシー → すべて削除</em> で消去可能。</li>
  <li><strong>アカウント</strong> — 削除されるまで。削除後、稼働システムからは 7 日以内、バックアップからは 30 日以内に消去。</li>
  <li><strong>購読レコード</strong> — 購読期間中および登録販売者の税法上必要な期間（請求書類は通常 10 年以下 — 当社にとっては匿名）。</li>
  <li><strong>クラッシュログ</strong> — 90 日後に削除。</li>
</ul>` },

    { n: 8, id: "rights", h: "あなたの権利",
      body: `<p>居住地に関わらず、データを実質的にコントロールできます。EU/UK（GDPR）、ブラジル（LGPD）、日本（個情法）、韓国（PIPA）、トルコ（KVKK）、カリフォルニア（CCPA/CPRA）では明確な権利として保障されています — 当社は居住地を問わず同等に扱います。</p>
<ul>
  <li><strong>開示</strong> — 当社が保有するあなたの個人情報のコピー取得。</li>
  <li><strong>訂正</strong> — 誤りの是正。</li>
  <li><strong>消去</strong> — 最短は本アプリの <em>プロフィール → プライバシー → すべて削除</em>。</li>
  <li><strong>利用停止・異議</strong> — 一部の利用の制限、または正当利益に基づく取扱いへの異議。</li>
  <li><strong>データポータビリティ</strong> — 機械可読形式での受領（CSV 書き出しが該当）。</li>
  <li><strong>同意の撤回</strong> — いつでも可能、過去の処理に影響しません。</li>
  <li><strong>苦情申立て</strong> — 個人情報保護委員会（日本）等、ご所在の監督機関へ。先に当社へご連絡いただけると幸いです。</li>
</ul>
<p>窓口：<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>。30 日以内に回答します。</p>` },

    { n: 9, id: "children", h: "未成年者",
      body: `<p>Soma は<strong>13 歳以上</strong>を対象としています。16 歳未満（お住まいの地域でデジタル同意年齢が異なる場合はその年齢未満）の方は、保護者と一緒にご利用ください。日本では、未成年者の利用にあたっては保護者の同意が必要です。</p>
<p>13 歳未満の方からの情報を意図的に収集することはありません。お子様が情報を提供されたと思われる場合はご連絡ください。削除します。</p>` },

    { n: 10, id: "intl", h: "越境移転",
      body: `<p>バックエンドは EU（ドイツ・フランクフルト）にあります。Apple のサービス（App Store、iCloud、Apple Health）と通信する場合、Apple のセーフガードのもと米国その他の国で処理されることがあります。EEA/UK から第三国への移転については、適用される場合に欧州委員会の標準契約条項に依拠します。</p>` },

    { n: 11, id: "security", h: "セキュリティ",
      body: `<p>ローカルデータは iOS のファイルデータ保護クラスのもと、暗号化された Core Data ストアに保管します。通信は TLS 1.3。アカウントのパスワードは Argon2id でハッシュ化。バックエンドへのアクセスは、ハードウェアキー MFA を用いる小規模かつ指名された担当者のみに制限しています。</p>
<p>完璧なシステムはありません。あなたにリスクを生じる個人情報の漏えい等を検知した場合、法令に従い 72 時間以内にあなたおよび監督機関へ通知します。</p>` },

    { n: 12, id: "changes", h: "本ポリシーの変更",
      body: `<p>本アプリの仕様や法令の変更に応じて、本ポリシーを更新することがあります。版、施行日、変更点の概要はページ冒頭に掲載します。重要な変更（収集範囲・提供範囲の拡大）については、施行前に本アプリ内でお知らせします。</p>` },
  ],
  contact: {
    "メール":     `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "件名":       `「プライバシー請求」とご記入ください。`,
    "回答":       `30 日以内。`,
    "住所":       `ご請求に応じてお知らせします。上記メールにご連絡ください。`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   한국어
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy.ko = {
  eyebrow: "개인정보",
  title: "당신의 측정값은 당신의 것입니다.",
  lede: "Soma는 하나의 단순한 약속 위에 만들어졌습니다 — 당신이 기록한 숫자는 당신의 iPhone에 남습니다. 이 페이지는 우리가 무엇을 처리하고 무엇은 절대 보지 않는지, 그리고 그것에 대해 당신이 무엇을 할 수 있는지 정확히 설명합니다.",
  effective: "2026년 5월 22일",
  updated: "2026년 5월 22일",
  version: "1.0",
  tldr: [
    "측정값은 당신의 iPhone에 있습니다. 우리에게 사본은 없습니다.",
    "Apple Health 동기화는 선택 사항이며 iOS 설정에서 언제든지 해제할 수 있습니다.",
    "구독은 Apple이 청구합니다. 우리는 결제 카드를 보지 않습니다.",
    "광고 없음. 데이터 판매 없음. 외부 분석은 기본적으로 꺼져 있습니다.",
    "모든 데이터를 CSV/PDF로 내보내거나, 두 번의 탭으로 모두 삭제할 수 있습니다."
  ],
  sections: [
    { n: 1, id: "who", h: "우리는 누구인가",
      body: `<p>Soma는 <strong>Pavlo Tanaiev</strong>(독립 개발자, 법인 없음)에서 운영하며, 본 방침에서는 「당사」 또는 「Soma」로 표기합니다. 당사는 Soma iOS 앱(「본 앱」)과 Soma+ 구독(「본 서비스」)과 관련하여 처리되는 개인정보의 <em>처리자(개인정보 처리 주체)</em>입니다.</p>
<p class="muted">정식 요청을 위한 우편 주소는 페이지 하단의 「문의처」를 확인하세요.</p>` },

    { n: 2, id: "scope", h: "본 방침의 적용 범위",
      body: `<p>본 방침은 본 앱과 본 서비스가 개인정보를 어떻게 처리하는지를 설명합니다. 본 앱 외부 — 제3자의 피트니스 트래커, 당사가 운영하지 않는 웹사이트, 의사나 코치와의 대화 — 에는 적용되지 않습니다.</p>
<p>본 앱을 설치하거나 사용함으로써 본 방침을 읽었다고 봅니다. 동의하지 않는다면 본 앱을 삭제하고 데이터를 지울 수 있습니다 — 먼저 데이터를 모두 삭제하는 방법은 <a href="#s-rights">당신의 권리</a>를 참조하세요.</p>` },

    { n: 3, id: "data", h: "어떤 데이터를 처리하나요",
      body: `<h3>3.1 직접 제공해 주시는 데이터</h3>
<ul>
  <li><strong>프로필</strong> — 출생 시 부여된 성별(해부도 일러스트와 기초대사 공식 선택에만 사용), 생년월일, 키, 단위(kg/lb, cm/in).</li>
  <li><strong>신체 측정값</strong> — 체중, 허리, 엉덩이, 가슴, 이두, 허벅지, 종아리, 목, 체지방률 — 타임스탬프와 함께 기기에 저장됩니다.</li>
  <li><strong>목표</strong> — 목표 체중, 목표 날짜, 선택 메모.</li>
  <li><strong>알림</strong> — 알림 시간 및 주간 요약 요일.</li>
  <li><strong>계정 자격증명</strong> — 계정을 생성하는 경우에만 이메일과 비밀번호 해시(평문은 저장하지 않습니다). 계정은 <em>선택 사항</em>입니다.</li>
</ul>
<h3>3.2 Apple Health에서(선택)</h3>
<p>권한을 허용하시면 기기 내 Apple Health에 아래 항목을 읽고 씁니다. Apple Health는 iPhone 안에 남아 있고, 당사 서버를 거치지 않습니다.</p>
<ul>
  <li>키(읽기)</li>
  <li>체질량 / 체중(읽기·쓰기)</li>
  <li>체지방률(읽기·쓰기)</li>
  <li>제지방량, 허리 둘레(가능한 경우 읽기)</li>
</ul>
<p>모든 권한은 <em>iOS 설정 → 개인정보 보호 및 보안 → 건강 → Soma</em>에서 언제든 철회할 수 있습니다.</p>
<h3>3.3 Apple In-App Purchase에서</h3>
<p>Soma+를 구독하실 때 Apple은 구독 상태를 확인하는 서명된 영수증, 거래 식별자, 최초 구매일, 갱신 상태를 당사에 전달합니다. <strong>당사는 카드 번호, 청구 주소, 결제 정보를 결코 수신하지 않습니다</strong> — Apple이 모두 처리합니다.</p>
<h3>3.4 진단 데이터(맞춤 항목은 기본 비활성)</h3>
<ul>
  <li><strong>충돌 보고서</strong> — 충돌 시 스택 트레이스, iOS 버전, 기기 모델을 수신합니다. 개인 식별 정보는 포함되지 않습니다.</li>
  <li><strong>익명 제품 이벤트</strong> — 「Quick Add 열기」 같은 집계 카운트 — <em>프로필 → 개인정보 → Soma 개선에 협력</em>에서 켜셔야 수집됩니다. 기본은 꺼짐.</li>
</ul>` },

    { n: 4, id: "why", h: "왜 처리하나요(법적 근거)",
      body: `<table>
  <thead><tr><th>목적</th><th>법적 근거(PIPA/GDPR)</th></tr></thead>
  <tbody>
    <tr><td>기기에서 본 앱 실행(차트, 추세, 알림)</td><td>계약 이행</td></tr>
    <tr><td>Soma+ 구독 처리</td><td>계약 이행</td></tr>
    <tr><td>Apple Health 읽기/쓰기</td><td>명시적 동의 — 철회 가능</td></tr>
    <tr><td>충돌 보고서 수신</td><td>본 앱 유지의 정당한 이익</td></tr>
    <tr><td>익명 제품 분석(동의 시)</td><td>동의</td></tr>
    <tr><td>법적 요청 대응</td><td>법적 의무</td></tr>
  </tbody>
</table>
<p>신체 측정값과 Apple Health 데이터는 GDPR 제9조의 <strong>건강 관련 데이터</strong>이며, 「개인정보 보호법」상 민감정보에 해당할 수 있습니다. 명시적 동의가 있거나 당신이 요청한 기능 제공에 반드시 필요한 경우에만 처리합니다.</p>` },

    { n: 5, id: "where", h: "데이터는 어디에 저장되나요",
      body: `<p>기본적으로 모든 데이터는 iPhone의 암호화된 Core Data 저장소에 있습니다. 다음 경우에만 기기를 떠납니다.</p>
<ul>
  <li><strong>iCloud 동기화(선택)</strong> — 켜면 iOS가 개인 iCloud 계정을 통해 로컬 저장소를 동기화합니다. Apple이 처리자이며 데이터는 전송 및 저장 시 암호화됩니다. 당사는 접근할 수 없습니다.</li>
  <li><strong>Apple Health(선택)</strong> — 데이터는 <em>기기 내에서만</em> 본 앱과 Apple Health 사이를 오갑니다. 당사 서버에 도달하지 않습니다.</li>
  <li><strong>CSV / PDF 내보내기</strong> — 파일은 기기에서 생성됩니다. 이후 사용은 당신의 선택입니다.</li>
  <li><strong>구독 영수증</strong> — Apple 서버에서 검증되며, 독일 프랑크푸르트의 당사 백엔드에 익명 레코드(사용자 ID, 제품 ID, 상태, 만료일)를 저장합니다.</li>
  <li><strong>계정(선택)</strong> — 생성하시면 이메일과 비밀번호 해시가 동일한 EU 백엔드에 저장됩니다. 측정값은 그곳으로 전송되지 않습니다.</li>
</ul>` },

    { n: 6, id: "share", h: "누구와 공유하나요",
      body: `<p>데이터를 판매하거나 임대하지 않습니다. 앞으로도 그러하지 않을 것입니다. 관여하는 주체는 다음과 같습니다.</p>
<table>
  <thead><tr><th>주체</th><th>받는 정보와 목적</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>In-App Purchase 영수증(과금). 허용 시 Apple Health. 본 앱 배포.</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>프랑크푸르트 백엔드 호스팅 — 익명 영수증 레코드 및 계정 이메일(있는 경우).</td></tr>
    <tr><td>Sentry GmbH</td><td>충돌 진단 — 익명 스택 트레이스에 한함.</td></tr>
    <tr><td>관할 기관</td><td>관할 법원·규제 당국의 유효한 법적 명령에 따른 경우에 한함.</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "얼마나 보관하나요",
      body: `<ul>
  <li><strong>기기 내 데이터</strong> — 본 앱이 설치된 동안. <em>프로필 → 개인정보 → 모든 데이터 삭제</em>에서 즉시 삭제.</li>
  <li><strong>계정</strong> — 삭제하실 때까지. 삭제 후 활성 시스템에서는 7일 이내, 백업에서는 30일 이내에 제거.</li>
  <li><strong>구독 레코드</strong> — 구독 기간 동안 및 등록 판매자가 적용받는 세법상 필요한 기간(일반적으로 영수증의 경우 최대 10년 — 당사에는 익명).</li>
  <li><strong>충돌 로그</strong> — 90일 후 삭제.</li>
</ul>` },

    { n: 8, id: "rights", h: "당신의 권리",
      body: `<p>거주지와 무관하게 자신의 데이터에 대한 실질적인 통제권을 가집니다. EU/UK(GDPR), 브라질(LGPD), 일본(APPI), 한국(PIPA), 튀르키예(KVKK), 캘리포니아(CCPA/CPRA)에서는 법적으로 보장된 권리입니다 — 거주지를 불문하고 동등하게 대우합니다.</p>
<ul>
  <li><strong>열람</strong> — 당사가 보유한 개인정보 사본 요청.</li>
  <li><strong>정정</strong> — 잘못된 정보의 수정.</li>
  <li><strong>삭제</strong> — 가장 빠른 방법은 본 앱의 <em>프로필 → 개인정보 → 모든 데이터 삭제</em>.</li>
  <li><strong>처리 정지·반대</strong> — 일부 처리의 제한, 정당한 이익 기반 처리에 대한 반대.</li>
  <li><strong>이동성</strong> — 기계 판독 가능한 형식으로 수령(앱의 CSV 내보내기).</li>
  <li><strong>동의 철회</strong> — 언제든 가능, 과거 처리에는 영향 없음.</li>
  <li><strong>고충 신청</strong> — 개인정보보호위원회 등 거주지 감독기관. 먼저 당사에 문의해 주시기를 바랍니다.</li>
</ul>
<p>요청 창구: <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>. 30일 이내에 답변합니다.</p>` },

    { n: 9, id: "children", h: "아동",
      body: `<p>Soma는 <strong>만 13세 이상</strong> 사용자를 대상으로 합니다. 한국에서는 만 14세 미만 아동의 개인정보를 처리하려면 법정대리인의 동의가 필요하므로, 만 14세 미만은 본 앱을 이용하지 마십시오.</p>
<p>당사는 만 13세 미만 아동으로부터 알면서 정보를 수집하지 않습니다. 아동이 정보를 제공했다고 판단되시면 알려 주십시오. 삭제하겠습니다.</p>` },

    { n: 10, id: "intl", h: "국외 이전",
      body: `<p>당사 백엔드는 EU(독일 프랑크푸르트)에 위치합니다. Apple 서비스(App Store, iCloud, Apple Health)와 통신할 때 Apple의 안전장치 아래 미국 또는 다른 국가에서 처리될 수 있습니다. EEA/UK에서 제3국으로의 이전에는 해당되는 경우 유럽위원회 표준계약조항을 사용합니다.</p>` },

    { n: 11, id: "security", h: "보안",
      body: `<p>로컬 데이터는 iOS 파일 데이터 보호 클래스 하의 암호화된 Core Data 저장소에 보관됩니다. 전송 구간은 TLS 1.3. 계정 비밀번호는 Argon2id로 해시 처리. 백엔드 접근은 하드웨어 키 MFA를 사용하는 소수의 지정 인원에 국한됩니다.</p>
<p>완벽한 시스템은 없습니다. 위험을 초래하는 개인정보 침해를 인지한 경우 법령이 정한 바에 따라 72시간 이내에 당사자와 관할 기관에 통지합니다.</p>` },

    { n: 12, id: "changes", h: "본 방침의 변경",
      body: `<p>본 앱이나 법률이 바뀌면 본 방침을 갱신할 수 있습니다. 버전, 시행일, 주요 변경 내용은 페이지 상단에 표시됩니다. 중대한 변경(수집·공유 범위의 확대) 전에는 시행 전 본 앱 내에서 안내해 드립니다.</p>` },
  ],
  contact: {
    "이메일":   `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "제목":     `「개인정보 요청」으로 보내 주세요.`,
    "답변":     `30일 이내.`,
    "주소":     `요청 시 안내해 드립니다. 위의 이메일로 연락 주세요.`
  }
};

/* ────────────────────────────────────────────────────────────────────────
   简体中文
   ──────────────────────────────────────────────────────────────────────── */
window.LEGAL_CONTENT.privacy["zh-Hans"] = {
  eyebrow: "隐私",
  title: "你的数据，归你所有。",
  lede: "Soma 建立在一个简单的承诺之上：你记录的数字会留在你的 iPhone 上。本页详细说明我们究竟处理什么、永不查看什么，以及你对此可以做些什么。",
  effective: "2026年5月22日",
  updated: "2026年5月22日",
  version: "1.0",
  tldr: [
    "你的测量数据在你的 iPhone 上。我们没有副本。",
    "Apple Health 同步是可选的，可在 iOS 设置中随时撤销。",
    "订阅由 Apple 计费。我们从不看到你的银行卡。",
    "无广告。不卖数据。第三方分析默认关闭。",
    "可一键导出 CSV/PDF，或两步删除全部数据。"
  ],
  sections: [
    { n: 1, id: "who", h: "我们是谁",
      body: `<p>Soma 由 <strong>Pavlo Tanaiev</strong>（个人开发者，无公司主体）运营，本政策中称为「我们」或「Soma」。我们是与 Soma iOS 应用（「本应用」）及 Soma+ 订阅（「本服务」）相关的个人信息的 <em>处理者（控制者）</em>。</p>
<p class="muted">如需正式请求所用通讯地址，请见页脚的「联系方式」。</p>` },

    { n: 2, id: "scope", h: "本政策的适用范围",
      body: `<p>本政策说明本应用与本服务如何处理个人信息。它不适用于本应用之外的任何事项 — 第三方健身追踪器、我们不运营的网站，或你与医生、教练的对话。</p>
<p>安装或使用本应用即视为你已阅读本政策。若你不同意，可卸载本应用并删除数据 — 在此之前如何清除，请见 <a href="#s-rights">你的权利</a>。</p>` },

    { n: 3, id: "data", h: "我们处理哪些数据",
      body: `<h3>3.1 你直接提供的数据</h3>
<ul>
  <li><strong>个人资料</strong> — 出生时分配的性别（仅用于挑选解剖图与基础代谢公式）、出生日期、身高、单位（kg/lb，cm/in）。</li>
  <li><strong>身体测量值</strong> — 体重、腰围、臀围、胸围、肱二头肌、大腿、小腿、颈围、体脂率 — 带时间戳，保存在你的设备上。</li>
  <li><strong>目标</strong> — 目标体重、目标日期、可选备注。</li>
  <li><strong>提醒</strong> — 你选择的每日时间和每周总结日。</li>
  <li><strong>账户凭据</strong> — 仅当你创建账户时 — 邮箱地址和密码哈希（绝不保存明文密码）。账户为 <em>可选</em>。</li>
</ul>
<h3>3.2 来自 Apple Health 的数据（可选）</h3>
<p>经你授权后，我们在你的设备上对 Apple Health 进行读写。Apple Health 留在你的 iPhone 上 — 不经过我们的服务器。</p>
<ul>
  <li>身高（读）</li>
  <li>体重 / 体质量（读 / 写）</li>
  <li>体脂率（读 / 写）</li>
  <li>瘦体重、腰围（可用时读取）</li>
</ul>
<p>可随时在 <em>iOS 设置 → 隐私与安全 → 健康 → Soma</em> 撤销任何授权。</p>
<h3>3.3 来自 Apple 内购的数据</h3>
<p>当你订阅 Soma+ 时，Apple 会向我们发送一份签名收据，确认订阅状态、交易标识、首次购买日期与续订状态。<strong>我们从不收到你的卡号、账单地址或任何支付信息</strong> — 全由 Apple 处理。</p>
<h3>3.4 诊断数据（个性化项默认关闭）</h3>
<ul>
  <li><strong>崩溃报告</strong> — 应用崩溃时，我们收到堆栈、iOS 版本和设备型号。不附带任何个人信息。</li>
  <li><strong>匿名产品事件</strong> — 例如「打开 Quick Add」的聚合计数 — 仅当你在 <em>个人资料 → 隐私 → 帮助改进 Soma</em> 中开启时收集。默认关闭。</li>
</ul>` },

    { n: 4, id: "why", h: "我们为何处理（及法律基础）",
      body: `<table>
  <thead><tr><th>目的</th><th>法律基础（GDPR / PIPL）</th></tr></thead>
  <tbody>
    <tr><td>在你的设备上运行本应用（图表、趋势、提醒）</td><td>履行合同所必需</td></tr>
    <tr><td>处理 Soma+ 订阅</td><td>履行合同所必需</td></tr>
    <tr><td>读写 Apple Health</td><td>你的明示同意 — 可撤回</td></tr>
    <tr><td>接收崩溃报告</td><td>维护本应用可用的合法利益</td></tr>
    <tr><td>匿名产品分析（你开启时）</td><td>同意</td></tr>
    <tr><td>响应法律请求</td><td>法定义务</td></tr>
  </tbody>
</table>
<p>身体测量值与 Apple Health 数据属 GDPR 第 9 条意义上的 <strong>健康相关数据</strong>，在《个人信息保护法》下可能属于 <strong>敏感个人信息</strong>。我们仅在你明示同意或为你请求的功能严格必要时处理。</p>` },

    { n: 5, id: "where", h: "数据存于何处",
      body: `<p>默认情况下，所有数据都保留在你的 iPhone 上的加密 Core Data 存储中。仅在以下情形会离开设备。</p>
<ul>
  <li><strong>iCloud 同步（可选）</strong> — 一旦开启，iOS 通过你的私人 iCloud 账户进行同步。Apple 为处理者；数据在传输与静态存储时均加密。我们无访问权。</li>
  <li><strong>Apple Health（可选）</strong> — 数据仅 <em>在设备内</em> 于本应用与 Apple Health 之间流转。不会到达我们的服务器。</li>
  <li><strong>CSV / PDF 导出</strong> — 文件在你的设备上生成。之后如何处置由你决定。</li>
  <li><strong>订阅收据</strong> — 在 Apple 服务器上验证；我们在德国法兰克福的后端保留匿名记录（用户 ID、产品 ID、状态、到期）。</li>
  <li><strong>账户（可选）</strong> — 若已创建，邮箱和密码哈希存储于同一 EU 后端。测量值不会发送至此。</li>
</ul>` },

    { n: 6, id: "share", h: "与谁共享",
      body: `<p>我们不出售或出租数据。从未做过，也不会。涉及的方仅有：</p>
<table>
  <thead><tr><th>对方</th><th>接收的内容与原因</th></tr></thead>
  <tbody>
    <tr><td>Apple Inc.</td><td>内购收据（计费）。开启时的 Apple Health。本应用分发。</td></tr>
    <tr><td>Hetzner Online GmbH</td><td>在法兰克福托管我们的后端 — 匿名收据记录及（若创建）账户邮箱。</td></tr>
    <tr><td>Sentry GmbH</td><td>崩溃诊断 — 仅匿名堆栈。</td></tr>
    <tr><td>主管机关</td><td>仅在有权法院或监管机构有效法律命令下。</td></tr>
  </tbody>
</table>` },

    { n: 7, id: "retain", h: "我们保留多久",
      body: `<ul>
  <li><strong>设备内数据</strong> — 在本应用安装期间。删除位于 <em>个人资料 → 隐私 → 删除全部数据</em>。</li>
  <li><strong>账户</strong> — 直至你删除。删除后，活跃系统中 7 日内移除，备份中 30 日内移除。</li>
  <li><strong>订阅记录</strong> — 订阅期间，加上注册卖方所在司法辖区税务法所要求的保留期（通常发票需保留 10 年内 — 对我们匿名）。</li>
  <li><strong>崩溃日志</strong> — 90 天后删除。</li>
</ul>` },

    { n: 8, id: "rights", h: "你的权利",
      body: `<p>无论你身在何处，你对自己的数据拥有实质性控制权。在欧盟/英国（GDPR）、巴西（LGPD）、日本（APPI）、韩国（PIPA）、土耳其（KVKK）、加州（CCPA/CPRA）以及中国（PIPL），下列权利受法律明确保护 — 我们一视同仁。</p>
<ul>
  <li><strong>查阅</strong> — 获取我们持有的关于你的个人信息副本。</li>
  <li><strong>更正</strong> — 纠正不准确之处。</li>
  <li><strong>删除</strong> — 最快路径：本应用 <em>个人资料 → 隐私 → 删除全部数据</em>。</li>
  <li><strong>限制 / 反对</strong> — 限制部分处理或反对基于合法利益的处理。</li>
  <li><strong>可携带性</strong> — 以机器可读格式接收数据（应用内 CSV 导出即可实现）。</li>
  <li><strong>撤回同意</strong> — 随时撤回，不影响此前处理。</li>
  <li><strong>投诉</strong> — 向你所在地数据保护机关。希望你先与我们联系。</li>
</ul>
<p>请发邮件至 <a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>。我们将在 30 日内回复。</p>` },

    { n: 9, id: "children", h: "儿童",
      body: `<p>Soma 面向 <strong>13 岁及以上</strong> 用户。在中国，处理 14 周岁以下未成年人的个人信息须取得监护人同意；未满 14 周岁请勿单独使用本应用。</p>
<p>我们不会有意收集 13 岁以下儿童的信息。若你认为有儿童提供了信息，请联系我们删除。</p>` },

    { n: 10, id: "intl", h: "跨境传输",
      body: `<p>我们的后端位于欧盟（德国法兰克福）。与 Apple 服务（App Store、iCloud、Apple Health）通信时，数据可能在 Apple 的保障措施下于美国或其他国家处理。对于自欧洲经济区/英国向第三国的传输，我们在适用时依据欧盟委员会的标准合同条款。</p>` },

    { n: 11, id: "security", h: "安全",
      body: `<p>本地数据保存在 iOS 文件数据保护类下的加密 Core Data 存储中。传输使用 TLS 1.3。账户密码以 Argon2id 哈希存储。后端访问仅限使用硬件密钥 MFA 的少数指名人员。</p>
<p>没有系统是完美的。一旦发现对你构成风险的个人信息侵害，我们将依法在 72 小时内通知你与主管机关。</p>` },

    { n: 12, id: "changes", h: "本政策的变更",
      body: `<p>本应用或法律变化时我们可能更新本政策。版本、生效日期与简短变更说明会展示在页面顶部。重大变更（扩大收集或共享范围）在生效前将通过本应用内通知你。</p>` },
  ],
  contact: {
    "邮箱":   `<a href="mailto:pavlo.tanaiev@gmail.com">pavlo.tanaiev@gmail.com</a>`,
    "主题":   `使用「隐私请求」最快。`,
    "答复":   `30 日内。`,
    "地址":   `应请求提供 — 请通过上方邮箱联系。`
  }
};
