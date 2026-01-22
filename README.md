# Restaurant Finance OS — управленческий фин-контур

## 1) Краткое описание продукта (1 экран)
Restaurant Finance OS — веб-дашборд для ресторана, который объединяет P&L и Cash Flow, автоматически считает KPI, строит графики, подсвечивает риски и объясняет кассовые разрывы. Пользователь вводит данные вручную или импортирует CSV/XLSX, а система ведёт управленческий контур: от продаж и закупок до ФОТ, OPEX, P&L, ДДС и план‑факта.

## 2) Роли пользователей и права доступа
- **Owner**: полный доступ ко всем ресторанам, настройкам, финансовым моделям, планам и audit‑логам. Управляет ролями, экспортом и интеграциями.
- **Manager**: доступ к данным своего ресторана, введение продаж/закупок/ФОТ, комментарии, просмотр KPI и детекторов.
- **Accountant**: доступ к денежным потокам, платежам, налогам, сверкам, выгрузкам и аудит‑логам. Ограниченный доступ к персональным данным.

## 3) Полная структура данных (ERD словами)
### Базовые сущности
- **organizations**: id (uuid), name (text), currency (text), timezone (text), created_at (timestamptz)
- **restaurants**: id (uuid), organization_id (uuid, FK organizations), name (text), city (text), opened_at (date), status (text)
- **users**: id (uuid), email (text), full_name (text), role (enum: owner/manager/accountant)
- **restaurant_users**: id (uuid), restaurant_id (uuid, FK), user_id (uuid, FK), role_override (enum, nullable)

### Настройки
- **settings**: id (uuid), restaurant_id (uuid, FK), period_grain (enum: day/week/month), avg_check_plan (numeric), guests_per_day_plan (numeric), conversion_plan (numeric), delivery_share_plan (numeric), food_cost_target (numeric), beverage_cost_target (numeric), labor_cost_target (numeric), opex_target (numeric), net_profit_target (numeric), acquiring_fee_pct (numeric), tax_rate_pct (numeric), aggregator_lag_days (int), acquiring_lag_days (int)
- **seasonality**: id (uuid), restaurant_id (uuid, FK), month (int), coefficient (numeric)
- **operating_days**: id (uuid), restaurant_id (uuid, FK), weekday (int), is_open (boolean), open_time (time), close_time (time)

### Продажи
- **sales_daily**: id (uuid), restaurant_id (uuid, FK), date (date), dine_in_revenue (numeric), delivery_revenue (numeric), takeaway_revenue (numeric), discounts (numeric), refunds (numeric), gross_revenue (numeric, calc), acquiring_fees (numeric), net_revenue (numeric, calc), checks_count (int), avg_check (numeric, calc), guests (int), comment (text)

### Меню-инжиниринг
- **menu_items**: id (uuid), restaurant_id (uuid, FK), category (text), name (text), sell_price (numeric), recipe_cost (numeric)
- **menu_sales**: id (uuid), menu_item_id (uuid, FK), date (date), quantity (int), revenue (numeric, calc)
- **menu_analytics**: id (uuid), menu_item_id (uuid, FK), period (text), margin_value (numeric), margin_pct (numeric), abc_rating (text), xyz_rating (text), decision (text)

### Закупки и склад
- **purchases**: id (uuid), restaurant_id (uuid, FK), date (date), supplier (text), amount (numeric), category (text), payment_type (enum: invoice/cash/debt), comment (text)
- **inventory**: id (uuid), restaurant_id (uuid, FK), period (text), opening_stock (numeric), receipts (numeric), theoretical_usage (numeric), waste (numeric), closing_stock (numeric), variance (numeric)

### ФОТ
- **employees**: id (uuid), restaurant_id (uuid, FK), name (text), position (text), hourly_rate (numeric), salary (numeric)
- **payroll**: id (uuid), employee_id (uuid, FK), period (text), hours (numeric), shifts (int), bonuses (numeric), taxes (numeric), total_cost (numeric)

### OPEX
- **opex**: id (uuid), restaurant_id (uuid, FK), date (date), category (text), amount (numeric), is_fixed (boolean), comment (text)

### P&L и Cash Flow
- **pl_summary**: id (uuid), restaurant_id (uuid, FK), period (text), net_revenue (numeric), cogs (numeric), gross_profit (numeric), labor_cost (numeric), opex (numeric), ebitda (numeric), interest (numeric), taxes (numeric), net_profit (numeric)
- **cashflow**: id (uuid), restaurant_id (uuid, FK), date (date), inflow_cash (numeric), inflow_card (numeric), inflow_delivery (numeric), inflow_other (numeric), outflow_suppliers (numeric), outflow_payroll (numeric), outflow_rent (numeric), outflow_taxes (numeric), outflow_other (numeric), opening_balance (numeric), closing_balance (numeric)

### План-факт
- **plans**: id (uuid), restaurant_id (uuid, FK), period (text), net_revenue_plan (numeric), food_cost_plan (numeric), labor_cost_plan (numeric), net_profit_plan (numeric)
- **plan_facts**: id (uuid), restaurant_id (uuid, FK), period (text), metric (text), plan_value (numeric), fact_value (numeric), variance_value (numeric), variance_pct (numeric), comment (text)

### Аудит
- **audit_log**: id (uuid), restaurant_id (uuid, FK), user_id (uuid, FK), action (text), entity (text), entity_id (uuid), payload (jsonb), created_at (timestamptz)

## 4) Логика расчётов (формулы/псевдоформулы)
### P&L
- Валовая выручка = зал + доставка + навынос − скидки − возвраты
- Чистая выручка = валовая выручка − эквайринг − комиссии агрегаторов
- COGS = закупки + списания + корректировки склада
- Валовая прибыль = чистая выручка − COGS
- EBITDA = валовая прибыль − ФОТ − OPEX
- Чистая прибыль = EBITDA − проценты − налоги
- Food cost % = COGS / чистая выручка
- ФОТ % = ФОТ / чистая выручка
- OPEX % = OPEX / чистая выручка

### Cash Flow
- Денежные поступления = нал (t) + карта (t + лаг эквайринга) + доставка (t + лаг агрегатора)
- Денежные выплаты = оплаты поставщикам + выплаты ФОТ + аренда + налоги + прочие
- Остаток на конец = остаток на начало + поступления − выплаты
- Кассовый разрыв = минимальное значение остатка в прогнозе < 0

### KPI
- Средний чек = чистая выручка / кол-во чеков
- Выручка на сотрудника = чистая выручка / кол-во сотрудников
- ФОТ на 1 чек = ФОТ / кол-во чеков
- EBITDA % = EBITDA / чистая выручка
- Точка безубыточности = fixed OPEX / (1 − (variable cost %))
- Запас прочности = факт выручка − точка безубыточности

### Детекторы
- Food cost > нормы → если food_cost_pct > target + 1 п.п.
- ФОТ % растёт при падении выручки → если labor_cost_pct_t > labor_cost_pct_t-1 и net_revenue_t < net_revenue_t-1
- Денег нет при прибыльном P&L → если net_profit > 0 и closing_balance < 0
- Закупки растут быстрее выручки → если purchases_growth_pct > revenue_growth_pct + 3 п.п.
- ТОП позиции продаются, но прибыль низкая → A‑категория + margin_pct < target

## 5) UI/UX
- **Экраны:** Логин, Дашборд, Настройки, Продажи, Закупки, ФОТ, OPEX, Меню‑инжиниринг, Склад, P&L, Cash Flow, План‑факт, AI‑ассистент, Audit log.
- **Компоненты:** таблицы, карточки KPI, графики, фильтры периода/ресторана, модальные формы ввода, комментарии, лента алертов.
- **Фильтры:** период, ресторан, сценарий (факт/план), канал продаж, категории расходов.
- **Drill‑down:** клик по KPI → исходные записи, клик по алерту → причины и детализация.
- **Экспорт:** CSV/XLSX/PDF по любому экрану, выгрузка P&L и ДДС.

## 6) Дашборды и графики
- **Выручка по дням:** stacked bar (зал/доставка/навынос), ось X = день, Y = ₽.
- **P&L структура:** clustered bar, ось X = неделя/месяц, Y = ₽.
- **EBITDA и чистая прибыль:** line, ось X = период, Y = ₽.
- **Food cost %, ФОТ %, OPEX %:** line + target line, ось X = период, Y = %.
- **Cash balance:** line + прогноз на N дней, ось X = дата, Y = ₽.
- **ABC меню:** Pareto chart + scatter (X = маржа %, Y = продажи), цвет = ABC.
- **Склад:** bar факт vs теоретический расход + line списания %.

## 7) Детекторы проблем
1) **Food cost > нормы**
   - Порог: фактический > план + 1 п.п.
   - Severity: warn → critical при +3 п.п.
   - Алерт: “Food cost выше нормы. Проверьте списания и закупочные цены.”
   - Причины: рост закупочных цен, списания, ошибки в техкартах.
   - Действия: пересчитать техкарты, проверить инвентаризацию.

2) **ФОТ % растёт при падении выручки**
   - Порог: ФОТ % +0.5 п.п. при снижении выручки
   - Severity: warn
   - Алерт: “ФОТ % растёт на фоне падения продаж.”
   - Действия: пересмотреть графики, оптимизировать смены.

3) **P&L прибыльный, но денег нет**
   - Порог: net_profit > 0 и closing_balance < 0
   - Severity: critical
   - Алерт: “Прибыль есть, но кассовый разрыв из‑за лагов.”
   - Действия: план платежей, сдвиг закупок, пересмотр лагов эквайринга.

4) **Закупки растут быстрее выручки**
   - Порог: рост закупок > рост выручки + 3 п.п.
   - Severity: warn
   - Алерт: “Закупки растут быстрее продаж.”
   - Действия: пересмотр норм списаний, сверка поставщиков.

5) **ТОП позиции продаются, но прибыль низкая**
   - Порог: ABC = A и margin_pct < target
   - Severity: info
   - Алерт: “Популярные позиции с низкой маржой.”
   - Действия: повышение цены или корректировка рецептуры.

## 8) План разработки (MVP → v1 → v2)
### MVP (1–2 недели)
- Настройки, продажи по дням, закупки (упрощённо), ФОТ (упрощённо)
- P&L сводка, базовый Cash Flow с лагами
- KPI дашборд + 5 детекторов

### v1 (4–6 недель)
- Меню‑инжиниринг, склад, план‑факт
- AI‑ассистент (агрегаты без персональных данных)
- Импорт/экспорт CSV/XLSX/PDF

### v2 (8–12 недель)
- Мульти‑ресторан, прогнозирование, интеграции POS/ERP
- Продвинутые сценарии “что‑если”, рекомендации цен и промо

## 9) Техническая реализация
### Рекомендуемый стек
- **Frontend:** Next.js + TypeScript + Tailwind + Recharts (быстрое прототипирование и SSR)
- **Backend:** Next.js API routes (простая интеграция) → при росте нагрузки NestJS
- **DB:** Postgres (Supabase) + миграции
- **Auth:** email + password / magic link
- **Импорт/экспорт:** CSV/XLSX/PDF
- **Логи:** audit_log
- **Деплой:** Vercel + Supabase

### Структура проекта
```
/app
  /api
  /page.tsx
/components
/lib
```

### Ключевые API endpoints
- `GET /api/kpi` — агрегированные KPI
- `GET /api/pl` — P&L итог
- `GET /api/cashflow` — ДДС и кассовые разрывы
- `POST /api/import` — импорт CSV/XLSX
- `POST /api/ai/insight` — запрос к AI‑ассистенту

## 10) Стартовый код‑скелет + примеры API
В репозитории уже есть базовый UI‑скелет и несколько API‑роутов (health, KPI, P&L, cashflow).

### Пример 1 — KPI
**Request**
```
GET /api/kpi
```
**Response**
```
{
  "period": "2024-09",
  "netRevenue": 4200000,
  "foodCostPct": 31.4,
  "laborCostPct": 28.1,
  "ebitdaPct": 14.8,
  "alerts": 3
}
```

### Пример 2 — P&L
**Request**
```
GET /api/pl
```
**Response**
```
{
  "period": "2024-09",
  "netRevenue": 4200000,
  "cogs": 1320000,
  "labor": 1180000,
  "opex": 820000,
  "ebitda": 880000,
  "taxes": 120000,
  "netProfit": 760000
}
```

### Пример 3 — Cash Flow
**Request**
```
GET /api/cashflow
```
**Response**
```
{
  "period": "2024-09",
  "openingBalance": 350000,
  "inflows": 4100000,
  "outflows": 3920000,
  "closingBalance": 530000,
  "projectedGapDay": "2024-09-26"
}
```

---

## AI‑ассистент: ограничения и безопасность
- Использует только агрегированные показатели (без персональных данных).
- RBAC: доступ только Owner/Manager; Accountant — только отчёты.
- Логирование запросов в audit_log.
- Запрет на “галлюцинации”: ответы обязаны ссылаться на вычисленные метрики (trace‑id + ссылки на расчёт).
- Режим “read‑only”: ассистент не меняет данные.
