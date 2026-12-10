# LendLoop — файл передачі проєкту

Дата актуалізації: 2026-12-10  
Мова документа: українська  
Робоча реалізація перевірена до commit `f3d3b997fe5b36dc1460f14214ccbc4f0acc14a8`; commit із цим документом буде новішим і документаційним.

## 1. Короткий статус

LendLoop — демозастосунок для локального обміну інструментами. Вебзастосунок, Clerk authentication, self-hosted Convex, PostgreSQL і self-hosted n8n розгорнуті у Railway.

Поточний стан:

- публічний вебзастосунок працює;
- каталог містить 7 фіктивних демонстраційних інструментів;
- реєстрація, вхід і захищений dashboard працюють;
- CRUD власних інструментів та borrowing flow реалізовані;
- обидва n8n workflows імпортовані й опубліковані;
- hosted positive path `Web → Convex → n8n → Convex → Activity` перевірений реальною фіктивною заявкою;
- daily overdue workflow виконав реальний Convex scan без workflow-помилок;
- усі п’ять Railway-сервісів мали статус `SUCCESS` під час фінальної перевірки;
- lint, strict typecheck, build і `35/35` тестів проходять.

Це робоча демоверсія, але не hardened production release.

## 2. Основні посилання

| Призначення | URL |
|---|---|
| Вебзастосунок | <https://lendloop-web-production.up.railway.app> |
| Self-hosted n8n | <https://lendloop-n8n-production.up.railway.app> |
| Convex backend | <https://convex-backend-production-c035b3e0.up.railway.app> |
| Convex HTTP action origin | <https://convex-backend-production-c035b3e0.up.railway.app/http> |
| Convex Dashboard | <https://convex-dashboard-production-0f6a327f.up.railway.app> |
| GitHub | <https://github.com/yuriychirkinian-personal/lendloop-fluence-takehome> |

Локальний репозиторій:

```text
/Users/yuriy/Desktop/Fluence_LendLoop
```

Основна гілка:

```text
main
```

`origin` вказує на персональний GitHub-репозиторій. Старий remote збережений як `previous-origin`.

## 3. Railway

Проєкт:

```text
lendloop-fluence
```

Project ID:

```text
cce9f4b1-18f2-48c7-b741-bd0289af0287
```

Production environment ID:

```text
cb0e55fd-b3c9-4fff-8e24-d61c44752ecf
```

| Сервіс | Service ID | Призначення |
|---|---|---|
| `lendloop-web` | `fa981034-51f2-4509-9e14-1835041444e0` | Next.js frontend і server runtime |
| `convex-backend` | `264c8c90-63b8-4c26-82e7-68d4a750c1c7` | Self-hosted Convex API/functions |
| `convex-dashboard` | `f4fedd06-8b5f-41e1-8b13-3f493c402207` | Convex administration UI |
| `Postgres` | `de34f1dd-045a-4579-a6be-9c31441c7b90` | Convex persistence |
| `lendloop-n8n` | `b1ca3031-0634-4950-ba39-9b041e869406` | Self-hosted automation runtime |

`lendloop-web` підключений до GitHub `main` і автоматично перевипускається після push. `lendloop-n8n` працює з офіційного image `docker.n8n.io/n8nio/n8n:3.5.6` і не залежить від платної функції n8n Variables.

## 4. Архітектура

```text
Browser
  ↓
Next.js + Clerk
  ↓ authenticated JWT
Self-hosted Convex
  ↓
PostgreSQL

Convex
  ↓ signed raw-body webhook
Self-hosted n8n
  ↓ signed write-back
Convex notifications / automation state
```

### Borrow notification

```text
Borrow request у вебзастосунку
  → Convex створює loan та automation event
  → POST n8n /webhook/lendloop-borrow-request
  → n8n перевіряє timestamp, exact body і HMAC
  → POST Convex /http/automation/borrow-notifications
  → Convex ідемпотентно створює Activity notification
```

### Daily overdue reminder

```text
Schedule 00:00 UTC або Manual Test Trigger
  → n8n підписує overdue scan
  → POST Convex /http/automation/overdue-loans
  → n8n перевіряє мінімальну відповідь
  → для кожного overdue loan викликає
    /http/automation/overdue-reminders
  → Convex ідемпотентно створює reminder
```

Конкретні секрети ніколи не повинні потрапляти у workflow JSON, Git, execution payload або документацію.

## 5. n8n

Workflow-файли у Git:

```text
n8n/workflows/borrow-request-notification.json
n8n/workflows/daily-overdue-reminder.json
```

Workflow IDs:

```text
f0c7f4a8-295b-45d0-b0fd-0e8ccf786e3c
5a34d8bf-3eb9-461a-ac34-9d04fca7caf0
```

Обидва workflows опубліковані. n8n має persistent Railway volume:

```text
/home/node/.n8n
```

Важливі runtime variables у Railway `lendloop-n8n`:

```text
AUTOMATION_SHARED_SECRET
CONVEX_AUTOMATION_BASE_URL
N8N_ENCRYPTION_KEY
N8N_USER_FOLDER
N8N_HOST
N8N_EDITOR_BASE_URL
WEBHOOK_URL
N8N_BLOCK_ENV_ACCESS_IN_NODE=false
NODE_FUNCTION_ALLOW_BUILTIN=crypto
```

Для Railway self-hosted Convex значення `CONVEX_AUTOMATION_BASE_URL` повинно використовувати `CONVEX_SITE_ORIGIN`, тобто закінчуватися на `/http`, без кінцевого `/`.

Через права Railway volume сервіс зараз запускається з `RAILWAY_RUN_UID=0`. Для hardened production бажано замінити це власним image/entrypoint, який один раз виправляє ownership volume і запускає n8n як непривілейований користувач.

## 6. Доступи та секрети

Секрети не записані у цей документ і не зберігаються у Git.

Локальний приватний запис доступу до n8n:

```text
/Users/yuriy/.config/lendloop-private/n8n-access.txt
```

Він має права доступу `600` і посилається на окремий локальний password file. Не комітити, не пересилати у відкритих каналах і не вставляти у workflow nodes.

Інші правила:

- Clerk keys зберігаються у Railway service variables та ігнорованих локальних env-файлах;
- n8n signing/encryption values зберігаються лише у Railway variables;
- Convex admin key, створений для одноразової конфігурації, видалений з локальних тимчасових файлів;
- GitHub personal token не повинен потрапляти в URL, Git config, логи або репозиторій;
- при передачі іншому власнику потрібно окремо ротувати Clerk, Railway, n8n owner password і automation secret.

## 7. Демонстраційні дані

Каталог містить 7 фіктивних інструментів:

1. Demo drill;
2. Cordless impact driver;
3. Extendable ladder;
4. Electric pressure washer;
5. Cordless hedge trimmer;
6. Orbital sander;
7. Socket & wrench set.

Для hosted n8n smoke створено фіктивного Clerk borrower, майбутню заявку на `Demo drill` та відповідну `borrow_created` notification. Ці дані не є реальними користувацькими даними.

## 8. Перевірка стану

### Веб і n8n

```bash
curl -I https://lendloop-web-production.up.railway.app
curl https://lendloop-n8n-production.up.railway.app/healthz
```

Очікування: web відповідає, n8n health повертає HTTP 200.

### Railway services

У linked Railway workspace:

```bash
railway service status --service lendloop-web --json
railway service status --service convex-backend --json
railway service status --service convex-dashboard --json
railway service status --service Postgres --json
railway service status --service lendloop-n8n --json
```

### Опубліковані workflows

```bash
railway ssh --service lendloop-n8n n8n list:workflow --active=true
```

Очікування: присутні обидва workflow IDs.

### Репозиторій

```bash
cd /Users/yuriy/Desktop/Fluence_LendLoop
npm ci
npm run lint
npm run typecheck
npm test
npm run build
node n8n/tests/static-check.mjs
node n8n/tests/freshness-boundary.mjs
bash n8n/tests/version-check.sh
bash n8n/tests/run-docker-integration.sh
```

Очікування: `35/35` tests і всі n8n gates PASS. Docker integration використовує test-only mock Convex; це окремо від уже виконаного hosted positive-path smoke.

## 9. Деплой і відновлення

### Web

Звичайний процес:

```text
commit → push origin main → Railway automatic deployment
```

Перед push обов’язково виконати lint, typecheck, tests і build.

Rollback:

1. вибрати попередній успішний deployment у Railway; або
2. зробити Git revert проблемного commit і push у `main`.

### n8n

Workflow source of truth — JSON у Git. Не редагувати production workflow без одночасного експорту та перевірки Git-версії.

При відновленні:

1. перевірити persistent volume `/home/node/.n8n`;
2. перевірити Railway variables без виведення їхніх значень;
3. імпортувати обидва workflow JSON;
4. опублікувати обидва workflow IDs;
5. перевірити `/healthz`;
6. виконати fictional borrow smoke та перевірити Activity notification.

Не видаляти volume під час звичайного redeploy.

## 10. Відомі обмеження

- Clerk використовує development/accountless конфігурацію з provider limits.
- Повна browser acceptance matrix не закрита.
- Hosted positive borrow path і daily scan перевірені, але весь live negative/retry/terminal matrix окремо не повторювався.
- n8n не надсилає email або SMS; workflow створює внутрішні Activity notifications.
- n8n SQLite зберігається на Railway volume; окремий backup/restore drill не виконаний.
- Немає повноцінного production monitoring, alerting та incident drill.
- `RAILWAY_RUN_UID=0` потрібно прибрати перед hardened production.
- `no-mistakes` tooling недоступний.

## 11. Що робити наступному власнику

Пріоритети:

1. замінити Clerk development keys на власну production Clerk application;
2. ротувати всі секрети після передачі;
3. прибрати запуск n8n від root;
4. додати n8n volume backup і restore test;
5. пройти повну desktop/mobile/browser acceptance matrix;
6. виконати hosted bad-signature, stale/future, duplicate, retry та terminal failure matrix;
7. додати monitoring/alerts для web, Convex, Postgres і n8n;
8. за потреби додати реального email/SMS provider окремим безпечним workflow.

## 12. Межі цього документа

Цей файл фіксує фактичний стан LendLoop на момент передачі. Історичні Reviewer/QA `ISSUES` у репозиторії залишаються незмінними й не переписуються пізнішими виправленнями.

Amazon/SellerBoard робота не є частиною LendLoop і залишається окремо призупиненою; цей handoff не надає дозволу на її відновлення.
