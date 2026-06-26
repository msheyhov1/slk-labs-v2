# ARCHITECTURE — SLK-labs v2 (Nocturne)

Карта реализации. Читать это, а не сканировать дерево.

## Поток данных / управления

```
app/layout.tsx
  ├─ next/font (Onest / Playfair Display / Geist Mono / Geist) → CSS-переменные на <body>
  ├─ <body data-edition="nocturne">           ← дефолт-редакция (SSR без вспышки)
  └─ EditionProvider (lib/theme.tsx)          ← состояние редакции/акцента/композиции/плотности/зерна
       └─ LenisProvider                        ← плавный скролл (off при reduced-motion)
            └─ app/page.tsx → components/Site.tsx (client)
                 ├─ edition==="nocturne" → NocturneSite
                 ├─ edition==="light"    → LightSite
                 └─ EditionSwitcher (фикс. снизу)  ← реализует «все 3»
```

`EditionProvider` пишет редакцию в `document.body.dataset.edition`, а акцент — в CSS-переменные
`--accent / --accent-glow / --accent-rgb` на `<html>`. Всё остальное читает эти переменные.

## Дерево

```
slk-labs-v2/
├── app/
│   ├── layout.tsx            # шрифты, метаданные, провайдеры, data-edition
│   ├── page.tsx              # → <Site/>
│   ├── globals.css           # @import tailwind + tokens + база + классы интерактива + анимации
│   └── icon.svg              # фавикон (амбер-точка)
├── styles/
│   └── tokens.css            # ЕДИНЫЙ ИСТОЧНИК ПРАВДЫ (палитры, типошкала, моушн, лейаут)
├── lib/
│   ├── theme.tsx             # EditionProvider + useEdition + ACCENTS/COMPOSITIONS
│   └── content.ts            # ВЕСЬ контент (nocturne / light / brand) — отдельно от логики
├── components/
│   ├── Site.tsx              # роутер редакций + свитчер
│   ├── EditionSwitcher.tsx   # переключатель редакция/акцент/композиция/плотность/зерно
│   ├── providers/LenisProvider.tsx
│   ├── hero/ConstellationCanvas.tsx   # МЕХАНИКА: живая сеть (canvas 2D), оба режима
│   ├── ui/{Reveal,Grain}.tsx
│   ├── nocturne/{Header,Hero,Marquee,Manifesto,Craft,Work,Contact,NocturneSite}.tsx
│   └── light/{Header,Hero,Services,Cases,Contact,LightSite}.tsx
└── public/assets/            # hero.jpg, case-01..06.jpg, grain.png
```

## Ключевые решения

- **Стилизация:** базовые/уникальные значения — инлайн-стили в компонентах (пиксель-в-пиксель к прототипу);
  всё, что требует `:hover`/`:focus` или общего поведения — классы в `globals.css` (инлайн перебивает CSS,
  поэтому интерактив живёт в классах: `.btn-amber`, `.craft-row`, `.case-card`, `.lt-*`, `.sw-*`…).
- **Цвет/акцент:** через CSS-переменные. Акцент Nocturne динамический; canvas получает hex пропом и
  перестраивается в `useEffect` при смене режима/акцента/плотности.
- **Reveal:** `components/ui/Reveal.tsx` — IntersectionObserver + класс `.in`, с safety-net на 1.4s.
- **Механика (`ConstellationCanvas`):** один компонент, два режима (`nocturne`/`light`) через `cfg`.
  Nocturne — угольки вверх, кремовые нити, акцент-связи к курсору, счётчик = связи с курсором.
  Light — нейтральный дрейф, костяные нити, зелёные узлы, счётчик = межузловые связи.
  `ResizeObserver` переживает смену редакции/композиции без `resize` окна. Счётчик пишется прямо в
  переданный `ref` (без 60fps-ререндеров React). Reduced-motion → один статичный кадр.

## Где что менять

- Тексты, услуги, кейсы → `lib/content.ts`.
- Палитра, шрифты-роли, типошкала, моушн → `styles/tokens.css`.
- Поведение сети → `components/hero/ConstellationCanvas.tsx`.
- Новый акцент / композиция → `lib/theme.tsx` (`ACCENTS` / `COMPOSITIONS`).
