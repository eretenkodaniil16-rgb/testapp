# ФОДТ · сверка 25 декабря 2026 года

База сравнения — content-live, 63ee3db860a4618a5cd6e41675511cf82d72b272. Манифест 60 → 61. Пакеты других дисциплин (154 записи) не изменены. Первая версия РК-1 остаётся доступна по прежнему пути.

| Контроль | Учтённые вхождения | Различные задания во вложениях | Повторные вхождения | Совпало с действующими ID | Новые ID | Всего в пакете |
|---|---:|---:|---:|---:|---:|---:|
| РК-1 | 159 | 53 | 106 | 49 | 4 | 73 |
| РК-2 | 68 | 30 | 38 | 0 | 30 | 30 |
| РК-3 | 226 | 175 | 51 | 0 | 175 | 175 |
| Итого | 453 | 258 | 195 | 49 | 209 | 278 |

72 прежних задания + 209 новых − 3 конфликтующих повтора = 278. У 49 прежних заданий обновлена ревизия. Ещё 20 сохранены без изменений. По старым ID трёх удалённых дублей история не переносится на другие ID автоматически.

## Как считали

13 файлов, 10 после исключения побайтовых копий. Сопоставлены 98 встроенных изображений DOCX, включая повторные снимки и фрагменты. Страницы предпросмотра, элементы интерфейса и повторно показанные части одного вопроса не считаются отдельными заданиями. Вхождение — запись перечня, отдельное задание в билете или различимое задание в серии снимков. Для частично перекрывающихся снимков дана одна ссылка на наиболее информативный кадр. Четыре иллюстрации в перечне Р1 используются для проверки графиков, отдельно в число вхождений не входят. Это редакционная разметка, а не число уникальных строк OCR.

Перестановки ответов, разница регистра, пунктуации и явные опечатки объединялись. Разные условия, значения, графики и существенные различия вариантов сохранены. Например, К3/54 и 74, К3/65 и 82 объединены. К3/57 и 77 отличаются составом вариантов. ИИ/3 и 36 оставлены из-за различий в ответах. Для РК-1 альтернативные формулировки перечня сохранены в sourceWording. Объединение близких формулировок вручную допускает погрешность.

## Ключи и ограничения

- Р1/2. Для 3 мкВ и 0,1 °C верно 30 мкВ/°C, как в Р1/23. Ошибка 0,3 уже была исправлена в старом банке.
- Р1/8, 10, 49. Оставлены ответы о компьютерной обработке сигнала, самописце и 4 Ом вместо калибровочного импульса, пирографа и 4 кОм. Совмещены старые позиции 68 → 10, 69 → 15, 62 → 61. Для заземления это ключ двух зачтённых попыток, без универсального норматива.
- К1/9. По полному баллу на нескольких снимках и перечню оставлены слабые биопотенциалы и высокое сопротивление. Помехи остаются в объяснении.
- К3/19. К тепловому действию добавлено механическое. Не переносить этот ключ на вопрос с одним ответом Б3с/13.
- К3/54, 74 и 72. Рентгеновское вместо инфракрасного. К3/59 — активность вместо постоянной распада. К3/62 — все тела, а не только нагретые выше 0 °C. К3/66 — энергия на единицу массы. К3/70 и 79 — свинец вместо водорода. Восемь отметок в семи разных заданиях.
- Итого в РК-3 изменены 8 уникальных ключей с учётом № 19. В РК-1 устранены 3 противоречивых ключа и пересмотрен 1 набор ответов. Итого 12 уникальных изменений по ключам. Неверные клики участников в этот счёт не входят.
- В 38 записях adaptedOptions отмечает добавленные варианты, в том числе старые варианты тренажёра для заданий без полного списка. Открытый ввод и сопоставления представлены выбором готового ответа. В К3/106 и 107 использованы рукописные «125» и «ослабляют». В ИИ сохранены исходные ключи. Для неоднозначных пунктов, в том числе ИИ/18, 23, 39, 44 и 52, даны оговорки. Нормативные ответы учебных перечней не следует использовать как актуальные инструкции.
- Девять привязок к реограммам, четыре из PDF и пять из DOCX. Изображения встроены в JSON в WebP без потерь, без персональных данных и подсказок интерфейса. Одни и те же формы кривых используются для разных задач. Б1с/37 — исходные варианты сохранены, пара 0,4 с и 150 уд/мин добавлена из расчёта прежнего банка, официального подтверждения нет. Б1с/49 — скорость обрезана, приняты 25 мм/с, 0,8 с и 75 уд/мин. Изображение Б3с/40 содержит разрыв, видны три варианта. Эти записи отмечены ambiguous.

## Проверки

- npm run validate:content — 157 пакетов, 3489 вопросов. Повторных ID нет. Проверка отпечатка по вопросу, отсортированным вариантам и изображению — 0 точных дублей ФОДТ.
- node scripts/sync-content-manifest.mjs повторно не изменил манифест. npm run typecheck и TESTAPP_STATIC_EXPORT=1 npm run build прошли.
- Chromium на локальной статической сборке с подстановкой локальных пакетов по адресам GitHub. Ширина 390 px — каталог, проверка текстов и вариантов, прохождение 278 заданий по ключам. Ширина 1280 px — 13 заданий реографии. На каждой ширине декодированы все 9 рисунков, проверены габариты. Дополнительно пройден экзамен из одного вопроса по гигиене. Ошибок страницы не зарегистрировано. Это не независимая научная проверка каждого ключа и не тест продакшена.

## Справочные материалы

[МАГАТЭ, определения доз](https://www.iaea.org/publications/8930/radiation-protection-and-safety-of-radiation-sources-international-basic-safety-standards) · [NRC, активность](https://www.nrc.gov/education-regulatory-research/glossary/becquerel-bq) · [NRC, излучение и защита](https://www.nrc.gov/facilities-safety/radiation-protection/radiation-and-its-health-effects/radiation-basics) · [NASA, рентгеновское излучение](https://science.nasa.gov/ems/11_xrays/) · [FDA, ультразвук](https://www.fda.gov/radiation-emitting-products/medical-imaging/ultrasound-imaging) · [МКРЗ 103, таблица коэффициентов](https://ec.europa.eu/health/scientific_committees/opinions_layman/security-scanners/en/figtableboxes/tissue-weighting-factors.htm)

## Указатель источников

Нумерация с единицы. Р1 — текст OFMDiD_reyting_1, Б1с — снимки Bilet-1.docx. К1 и Доп — PDF Bilet-1 и Bilet-1_dop. Р2 и Р2с — текст и снимки «2 рейтинг», Р2б — текст 1a0d…docx. К2 — BILET_K-2_prosmotr_popytki.pdf. К3 — ФОДиТ_РК-3.pdf. Б3с — снимки ofmdit_3. ИИ — ionizing_radiation_questions_bank.pdf. В столбце «Варианты» плюс означает дополненный список.

| ID | Источники | Варианты | Рисунок |
|---|---|---|---|
| fodt.rubezh1.sensors-electronics.001 | Р1/17, Р1/61, Б1с/14, Б1с/40 |  |  |
| fodt.rubezh1.sensors-electronics.002 | Р1/34, Доп/11 |  |  |
| fodt.rubezh1.sensors-electronics.003 | Р1/31, Р1/64, К1/11, Доп/8, Б1с/46 |  |  |
| fodt.rubezh1.sensors-electronics.004 | Р1/7, Р1/33, Р1/67, Доп/10 |  |  |
| fodt.rubezh1.sensors-electronics.005 | Р1/35, Р1/65, Доп/12, Б1с/48 |  |  |
| fodt.rubezh1.sensors-electronics.006 | Р1/38, Р1/72, К1/1, Б1с/6 |  |  |
| fodt.rubezh1.sensors-electronics.007 | Р1/16, Р1/50, Б1с/22, Б1с/45 |  |  |
| fodt.rubezh1.sensors-electronics.008 | Р1/11, Р1/32, Р1/42, Доп/9, Б1с/10, Б1с/42 |  |  |
| fodt.rubezh1.sensors-electronics.009 | Р1/6, Р1/56, Б1с/31, Б1с/45 |  |  |
| fodt.rubezh1.sensors-electronics.010 | Р1/8, Р1/57, Б1с/32 |  |  |
| fodt.rubezh1.sensors-electronics.011 | Р1/21, Р1/59, К1/8, Б1с/34 |  |  |
| fodt.rubezh1.sensors-electronics.012 | Р1/52, Б1с/9, Б1с/25 |  |  |
| fodt.rubezh1.sensors-electronics.013 | Р1/40, К1/9, Б1с/8, Б1с/21, Б1с/47 |  |  |
| fodt.rubezh1.sensors-electronics.014 | Р1/69 | + |  |
| fodt.rubezh1.sensors-electronics.015 | Р1/10, Р1/19, Б1с/26 |  |  |
| fodt.rubezh1.sensors-electronics.016 | Только прежний банк |  |  |
| fodt.rubezh1.sensors-electronics.017 | Р1/2, Р1/23, Доп/2 | + |  |
| fodt.rubezh1.sensors-electronics.018 | Р1/13, Б1с/2 | + |  |
| fodt.rubezh1.sensors-electronics.019 | Р1/71 | + |  |
| fodt.rubezh1.sensors-electronics.020 | Р1/45, Б1с/13 | + |  |
| fodt.rubezh1.sensors-electronics.021 | Р1/47, К1/2, Б1с/16, Б1с/38 | + |  |
| fodt.rubezh1.sensors-electronics.022 | Р1/54, Б1с/27 | + |  |
| fodt.rubezh1.sensors-electronics.023 | Р1/63, Б1с/43 | + |  |
| fodt.rubezh1.bioelectric-ecg.001 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.002 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.003 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.004 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.005 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.006 | Р1/24, К1/3, Доп/3 |  |  |
| fodt.rubezh1.bioelectric-ecg.007 | Р1/14, Р1/55, Б1с/28, Б1с/35 |  |  |
| fodt.rubezh1.bioelectric-ecg.008 | Р1/48, Б1с/17 |  |  |
| fodt.rubezh1.bioelectric-ecg.009 | Р1/37, Б1с/3, Б1с/44 |  |  |
| fodt.rubezh1.bioelectric-ecg.010 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.011 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.012 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.013 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.014 | Р1/66 | + |  |
| fodt.rubezh1.bioelectric-ecg.015 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.016 | Только прежний банк |  |  |
| fodt.rubezh1.rheography.001 | Р1/3 | + |  |
| fodt.rubezh1.rheography.002 | Только прежний банк |  |  |
| fodt.rubezh1.rheography.003 | Р1/25, Б1с/36 |  | Да |
| fodt.rubezh1.rheography.004 | Р1/27, Доп/4, Б1с/4 |  | Да |
| fodt.rubezh1.rheography.005 | Р1/4, К1/4, Б1с/29, Б1с/44 |  | Да |
| fodt.rubezh1.rheography.006 | Только прежний банк |  |  |
| fodt.rubezh1.rheography.007 | Р1/26, Б1с/19, Б1с/30 |  | Да |
| fodt.rubezh1.rheography.008 | Р1/5, К1/5, Б1с/5 |  | Да |
| fodt.rubezh1.rheography.009 | Р1/28, Доп/5 |  | Да |
| fodt.rubezh1.rheography.010 | Только прежний банк |  |  |
| fodt.rubezh1.metrology-safety.001 | Р1/30, Р1/44, К1/10, Доп/7, Б1с/12, Б1с/40, Б1с/46 |  |  |
| fodt.rubezh1.metrology-safety.002 | Р1/29, Доп/6 |  |  |
| fodt.rubezh1.metrology-safety.003 | Р1/9, Р1/58, Б1с/33, Б1с/48 |  |  |
| fodt.rubezh1.metrology-safety.004 | Р1/62, К1/12, Б1с/33, Б1с/41 |  |  |
| fodt.rubezh1.metrology-safety.005 | Р1/39, Б1с/7, Б1с/23, Б1с/39 |  |  |
| fodt.rubezh1.metrology-safety.006 | Р1/41, Б1с/9, Б1с/32 |  |  |
| fodt.rubezh1.metrology-safety.007 | Р1/51, Р1/68, Б1с/24, Б1с/31 |  |  |
| fodt.rubezh1.metrology-safety.008 | Р1/18, Р1/43, Б1с/11 |  |  |
| fodt.rubezh1.metrology-safety.009 | Р1/22, Доп/1 |  |  |
| fodt.rubezh1.metrology-safety.010 | Только прежний банк |  |  |
| fodt.rubezh1.metrology-safety.011 | Только прежний банк |  |  |
| fodt.rubezh1.metrology-safety.012 | Р1/1, Р1/49, Б1с/20, Б1с/43 |  |  |
| fodt.rubezh1.sensors-electronics.024 | Р1/12, Р1/60, Б1с/38 |  |  |
| fodt.rubezh1.sensors-electronics.025 | Р1/15, Р1/53, Б1с/27, Б1с/39 |  |  |
| fodt.rubezh1.sensors-electronics.026 | Р1/70 | + |  |
| fodt.rubezh1.metrology-safety.014 | Р1/20, К1/7, Б1с/41 |  |  |
| fodt.rubezh1.bioelectric-ecg.017 | Только прежний банк |  |  |
| fodt.rubezh1.rheography.011 | Б1с/37 | + | Да |
| fodt.rubezh1.bioelectric-ecg.018 | Только прежний банк |  |  |
| fodt.rubezh1.bioelectric-ecg.019 | Только прежний банк |  |  |
| fodt.sensors-electronics.sensor | Р1/46, Б1с/15 |  |  |
| fodt.sensors-electronics.electrodes | Р1/36, К1/6, Б1с/1 |  |  |
| fodt.rheography.amp06 | Б1с/18 |  | Да |
| fodt.rheography.cycle08 | Б1с/49 |  | Да |
| fodt.acoustics.001 | К2/1 | + |  |
| fodt.acoustics.002 | Р2с/1, К2/2 | + |  |
| fodt.acoustics.003 | Р2/6, Р2б/6, К2/3 |  |  |
| fodt.acoustics.004 | Р2/3, Р2б/3, К2/4 |  |  |
| fodt.acoustics.005 | Р2/20, Р2б/20, К2/5 |  |  |
| fodt.acoustics.006 | Р2/17, Р2б/17, К2/6 |  |  |
| fodt.acoustics.007 | Р2/7, Р2б/7, К2/7 |  |  |
| fodt.acoustics.008 | Р2/19, Р2б/19, К2/8 |  |  |
| fodt.acoustics.009 | Р2/4, Р2б/4, К2/9 |  |  |
| fodt.acoustics.010 | Р2с/2, К2/10 |  |  |
| fodt.acoustics.011 | Р2/11, Р2б/11, К2/11 |  |  |
| fodt.acoustics.012 | Р2/8, Р2б/8, К2/12 |  |  |
| fodt.acoustics.013 | Р2с/3, К2/13 |  |  |
| fodt.acoustics.014 | Р2/10, Р2б/10, К2/14 |  |  |
| fodt.acoustics.015 | Р2/18, Р2б/18, К2/15 |  |  |
| fodt.acoustics.0d2 | Р2/2, Р2б/2 | + |  |
| fodt.acoustics.d16 | Р2/16, Р2б/16 | + |  |
| fodt.acoustics.d23 | Р2/23, Р2б/23 | + |  |
| fodt.acoustics.0d1 | Р2/1, Р2б/1 | + |  |
| fodt.acoustics.0d5 | Р2/5, Р2б/5 | + |  |
| fodt.acoustics.0d9 | Р2/9, Р2б/9 | + |  |
| fodt.acoustics.d12 | Р2/12, Р2б/12 | + |  |
| fodt.acoustics.d13 | Р2/13, Р2б/13 | + |  |
| fodt.acoustics.d14 | Р2/14, Р2б/14 | + |  |
| fodt.acoustics.d15 | Р2/15, Р2б/15 | + |  |
| fodt.acoustics.d21 | Р2/21, Р2б/21 | + |  |
| fodt.acoustics.d22 | Р2/22, Р2б/22 | + |  |
| fodt.acoustics.d24 | Р2/24, Р2б/24 | + |  |
| fodt.acoustics.0s4 | Р2с/4 |  |  |
| fodt.acoustics.0s5 | Р2с/5 |  |  |
| fodt.therapy.001 | К3/1, Б3с/29 |  |  |
| fodt.therapy.002 | К3/2 |  |  |
| fodt.therapy.003 | К3/3, Б3с/23 |  |  |
| fodt.therapy.004 | К3/4, Б3с/17 |  |  |
| fodt.therapy.005 | К3/5, Б3с/9 |  |  |
| fodt.therapy.006 | К3/6 |  |  |
| fodt.therapy.007 | К3/7, Б3с/25 |  |  |
| fodt.therapy.008 | К3/8 |  |  |
| fodt.therapy.009 | К3/9, Б3с/24 |  |  |
| fodt.therapy.010 | К3/10, Б3с/22 |  |  |
| fodt.therapy.011 | К3/11, Б3с/12 |  |  |
| fodt.therapy.012 | К3/12 |  |  |
| fodt.therapy.013 | К3/13, Б3с/26 |  |  |
| fodt.therapy.014 | К3/14, Б3с/1 |  |  |
| fodt.therapy.015 | К3/15, Б3с/10 |  |  |
| fodt.therapy.016 | К3/16, Б3с/14 |  |  |
| fodt.therapy.017 | К3/17, Б3с/8 |  |  |
| fodt.therapy.018 | К3/18, Б3с/7 |  |  |
| fodt.therapy.019 | К3/19 |  |  |
| fodt.therapy.020 | К3/20 |  |  |
| fodt.therapy.021 | К3/21 |  |  |
| fodt.therapy.022 | К3/22 |  |  |
| fodt.therapy.023 | К3/23 |  |  |
| fodt.therapy.024 | К3/24, Б3с/32 |  |  |
| fodt.therapy.025 | К3/25, Б3с/30 |  |  |
| fodt.therapy.026 | К3/26 |  |  |
| fodt.therapy.027 | К3/27 |  |  |
| fodt.radiation.028 | К3/28 |  |  |
| fodt.radiation.029 | К3/29 |  |  |
| fodt.radiation.030 | К3/30, Б3с/33 |  |  |
| fodt.radiation.031 | К3/31 |  |  |
| fodt.radiation.032 | К3/32, Б3с/31 |  |  |
| fodt.radiation.033 | К3/33, Б3с/37 |  |  |
| fodt.radiation.034 | К3/34 |  |  |
| fodt.radiation.035 | К3/35 |  |  |
| fodt.radiation.036 | К3/36, Б3с/37 |  |  |
| fodt.radiation.037 | К3/37, Б3с/36 |  |  |
| fodt.radiation.038 | К3/38, Б3с/3 |  |  |
| fodt.radiation.039 | К3/39, Б3с/35 |  |  |
| fodt.radiation.040 | К3/40, Б3с/34 |  |  |
| fodt.radiation.041 | К3/41, Б3с/18 |  |  |
| fodt.radiation.042 | К3/42 |  |  |
| fodt.radiation.043 | К3/43, Б3с/2 |  |  |
| fodt.radiation.044 | К3/44, Б3с/18 |  |  |
| fodt.radiation.045 | К3/45, Б3с/33 |  |  |
| fodt.radiation.046 | К3/46, Б3с/2, Б3с/11, Б3с/16 |  |  |
| fodt.radiation.047 | К3/47 |  |  |
| fodt.radiation.048 | К3/48 |  |  |
| fodt.radiation.049 | К3/49 |  |  |
| fodt.radiation.050 | К3/50, Б3с/38 |  |  |
| fodt.radiation.051 | К3/51 |  |  |
| fodt.radiation.052 | К3/52, Б3с/34 |  |  |
| fodt.radiation.053 | К3/53, Б3с/3 |  |  |
| fodt.radiation.054 | К3/54, К3/74 |  |  |
| fodt.radiation.055 | К3/55, Б3с/19 |  |  |
| fodt.radiation.056 | К3/56 |  |  |
| fodt.radiation.057 | К3/57, Б3с/17 |  |  |
| fodt.radiation.058 | К3/58 |  |  |
| fodt.radiation.059 | К3/59 |  |  |
| fodt.radiation.060 | К3/60, Б3с/32 |  |  |
| fodt.radiation.061 | К3/61 |  |  |
| fodt.radiation.062 | К3/62, Б3с/6 |  |  |
| fodt.radiation.063 | К3/63, Б3с/11 |  |  |
| fodt.radiation.064 | К3/64 |  |  |
| fodt.radiation.065 | К3/65, К3/82 |  |  |
| fodt.radiation.066 | К3/66, Б3с/16 |  |  |
| fodt.radiation.067 | К3/67 |  |  |
| fodt.radiation.068 | К3/68 |  |  |
| fodt.radiation.069 | К3/69, Б3с/19 |  |  |
| fodt.radiation.070 | К3/70 |  |  |
| fodt.radiation.071 | К3/71 |  |  |
| fodt.radiation.072 | К3/72 |  |  |
| fodt.radiation.073 | К3/73 |  |  |
| fodt.radiation.075 | К3/75, Б3с/6 |  |  |
| fodt.radiation.076 | К3/76 |  |  |
| fodt.radiation.077 | К3/77 |  |  |
| fodt.radiation.078 | К3/78 |  |  |
| fodt.radiation.079 | К3/79 |  |  |
| fodt.radiation.080 | К3/80 |  |  |
| fodt.radiation.081 | К3/81 |  |  |
| fodt.radiation.083 | К3/83 |  |  |
| fodt.radiation.084 | К3/84 |  |  |
| fodt.radiation.085 | К3/85 |  |  |
| fodt.radiation.086 | К3/86 |  |  |
| fodt.radiation.087 | К3/87, Б3с/20 |  |  |
| fodt.radiation.088 | К3/88 |  |  |
| fodt.radiation.089 | К3/89 |  |  |
| fodt.radiation.090 | К3/90 |  |  |
| fodt.radiation.091 | К3/91, Б3с/20 |  |  |
| fodt.radiation.092 | К3/92 |  |  |
| fodt.radiation.093 | К3/93, Б3с/5 |  |  |
| fodt.radiation.094 | К3/94 |  |  |
| fodt.radiation.095 | К3/95, Б3с/21 |  |  |
| fodt.radiation.096 | К3/96, Б3с/4 |  |  |
| fodt.radiation.097 | К3/97, Б3с/4 |  |  |
| fodt.radiation.098 | К3/98 |  |  |
| fodt.radiation.099 | К3/99, Б3с/39 |  |  |
| fodt.radiation.100 | К3/100 |  |  |
| fodt.radiation.101 | К3/101 |  |  |
| fodt.radiation.102 | К3/102 |  |  |
| fodt.radiation.103 | К3/103 |  |  |
| fodt.radiation.104 | К3/104 |  |  |
| fodt.radiation.105 | К3/105 |  |  |
| fodt.radiation.106 | К3/106 | + |  |
| fodt.radiation.107 | К3/107 | + |  |
| fodt.therapy.doc13 | Б3с/13 |  |  |
| fodt.therapy.doc15 | Б3с/15 |  |  |
| fodt.therapy.doc28 | Б3с/28 |  |  |
| fodt.dose.001 | ИИ/1 |  |  |
| fodt.dose.002 | ИИ/2 |  |  |
| fodt.dose.003 | ИИ/3 |  |  |
| fodt.dose.004 | ИИ/4 |  |  |
| fodt.dose.005 | ИИ/5 |  |  |
| fodt.dose.006 | ИИ/6 |  |  |
| fodt.dose.007 | ИИ/7 |  |  |
| fodt.dose.008 | ИИ/8 |  |  |
| fodt.dose.009 | ИИ/9 |  |  |
| fodt.dose.010 | ИИ/10 |  |  |
| fodt.dose.011 | ИИ/11 |  |  |
| fodt.dose.012 | ИИ/12 |  |  |
| fodt.dose.013 | ИИ/13 |  |  |
| fodt.dose.014 | ИИ/14 |  |  |
| fodt.dose.015 | ИИ/15 |  |  |
| fodt.dose.016 | ИИ/16 |  |  |
| fodt.dose.017 | ИИ/17 |  |  |
| fodt.dose.018 | ИИ/18 |  |  |
| fodt.dose.019 | ИИ/19 |  |  |
| fodt.dose.020 | ИИ/20 |  |  |
| fodt.dose.021 | ИИ/21 |  |  |
| fodt.dose.022 | ИИ/22 |  |  |
| fodt.dose.023 | ИИ/23 |  |  |
| fodt.dose.024 | ИИ/24 |  |  |
| fodt.dose.025 | ИИ/25 |  |  |
| fodt.dose.026 | ИИ/26 |  |  |
| fodt.dose.027 | ИИ/27 |  |  |
| fodt.dose.028 | ИИ/28 |  |  |
| fodt.dose.029 | ИИ/29 |  |  |
| fodt.dose.030 | ИИ/30 |  |  |
| fodt.dose.031 | ИИ/31 |  |  |
| fodt.dose.032 | ИИ/32 |  |  |
| fodt.dose.033 | ИИ/33 |  |  |
| fodt.dose.034 | ИИ/34 |  |  |
| fodt.dose.035 | ИИ/35 |  |  |
| fodt.dose.036 | ИИ/36 |  |  |
| fodt.dose.037 | ИИ/37 |  |  |
| fodt.dose.038 | ИИ/38 |  |  |
| fodt.dose.039 | ИИ/39 |  |  |
| fodt.dose.040 | ИИ/40 |  |  |
| fodt.dose.041 | ИИ/41 |  |  |
| fodt.dose.042 | ИИ/42 |  |  |
| fodt.dose.043 | ИИ/43 |  |  |
| fodt.dose.044 | ИИ/44 |  |  |
| fodt.dose.045 | ИИ/45 |  |  |
| fodt.dose.046 | ИИ/46 |  |  |
| fodt.dose.047 | ИИ/47 |  |  |
| fodt.dose.048 | ИИ/48 |  |  |
| fodt.dose.049 | ИИ/49 |  |  |
| fodt.dose.050 | ИИ/50 |  |  |
| fodt.dose.051 | ИИ/51 |  |  |
| fodt.dose.052 | ИИ/52 |  |  |
| fodt.dose.053 | ИИ/53 |  |  |
| fodt.dose.054 | ИИ/54 |  |  |
| fodt.dose.055 | ИИ/55 |  |  |
| fodt.dose.056 | ИИ/56 |  |  |
| fodt.dose.057 | ИИ/57 | + |  |
| fodt.dose.058 | ИИ/58 | + |  |
| fodt.dose.059 | ИИ/59 | + |  |
| fodt.dose.060 | ИИ/60 | + |  |
| fodt.dose.061 | ИИ/61 | + |  |
| fodt.dose.062 | ИИ/62 | + |  |
| fodt.dose.063 | ИИ/63 | + |  |
| fodt.dose.064 | ИИ/64 | + |  |
| fodt.dose.065 | ИИ/65 | + |  |
| fodt.therapy.doc27 | Б3с/27 |  |  |
| fodt.radiation.doc40 | Б3с/40 |  |  |

## Контрольные суммы исходников

| Файл | SHA-256 |
|---|---|
| 1a0d5bfc1579099102dcd73e01b5fff4.docx | a9b1f09c34a8b289c2746219b190cac080dca4c36f389f87b1a0bf2a5c402b45 |
| 2 рейтинг.docx | 9d1928d56eef56f54b373649fa1ec945fa4fa2222dbeb6ad3e452d20b745e031 |
| BILET_K-2_prosmotr_popytki.pdf | 12afb7b50805c8fad5576a33ec05c1116fe956ddf19d903c7fa23683d711eeda |
| Bilet-1 (1).pdf | d4de6945c0d1e8aba64709a4b5ceed8950de10adad4d4b1f84e944df14653df7 |
| Bilet-1.docx | 4acaa5f1ff4bce5f29d3f4a3cb0a1fe00e9c1ea11f59ebd0bd22271108ad89c8 |
| Bilet-1.pdf | d4de6945c0d1e8aba64709a4b5ceed8950de10adad4d4b1f84e944df14653df7 |
| Bilet-1_dop (1).pdf | 3d5979c9c4faa7c05e97af37083def4eb18d30721db01ef146a05a32d01e3018 |
| Bilet-1_dop.pdf | 3d5979c9c4faa7c05e97af37083def4eb18d30721db01ef146a05a32d01e3018 |
| OFMDiD_reyting_1 (1).docx | 9d2c03f8bae53268eb6890d12872d711d65c8fa8cb1030f4b5f6166eb6b6c214 |
| OFMDiD_reyting_1.docx | 9d2c03f8bae53268eb6890d12872d711d65c8fa8cb1030f4b5f6166eb6b6c214 |
| ionizing_radiation_questions_bank.pdf | 80d23b7c98e099eb884d7990b03888816eb8e84275f9c9fcc097c6a764ee7d5d |
| ofmdit_3.docx | 9dc8f47f0c6e15ca3ec5337839624171306dade96dae9bb3788d087068026f66 |
| ФОДиТ_РК-3.pdf | 491e603107456bc6777aafb3994814d5a8a65ef3d676c6f419b4a9f4835a4e57 |
