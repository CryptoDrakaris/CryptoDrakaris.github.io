# Drakaris

**Сайт:** https://nft.drakaris.download/

Личный сайт NFT-коллекционера `drakaris.eth`: вся коллекция кошелька на трёх языках (RU, KZ, EN).
Флагманские проекты — каждый в своём фирменном стиле, остальное — в разделе «Другие».

Правила проекта и все принятые решения: [CLAUDE.md](CLAUDE.md).
Как поднять проект на другом компьютере: [SETUP.md](SETUP.md).

## Локальная работа

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # сборка в dist/
```

## Обновление коллекции

После покупки или продажи NFT:

```bash
npm run fetch    # читает кошелёк, скачивает новые оригиналы
npm run derive   # готовит превью и акцентные цвета
npm run build
```

Затем закоммитить изменения в `data/` и `public/derived/` и запушить — сайт пересоберётся сам.

## Публикация на Cloudflare

Сайт – статические файлы в Cloudflare Workers (без кода Worker), настройки в [wrangler.jsonc](wrangler.jsonc).
Сборку запускает Workers Builds на каждый `git push` в `main`.

Настройка, один раз (Cloudflare → Workers & Pages → Create → Import a repository):

| Поле | Значение |
|---|---|
| Репозиторий | `CryptoDrakaris/CryptoDrakaris.github.io` |
| Production branch | `main` |
| Build command | `npm run build:cloudflare` |
| Deploy command | `npx wrangler deploy` |

Адрес `nft.drakaris.download` прописан в `wrangler.jsonc` (`routes`, `custom_domain`): первая выгрузка сама
создаёт запись DNS и сертификат. Адрес для canonical, sitemap и hreflang – в скрипте `build:cloudflare` (`SITE`).
Трекер «План Абая» (`/abay/`) на Cloudflare не выгружается и остаётся на GitHub Pages: https://cryptodrakaris.github.io/abay/.
`build:cloudflare` перед выгрузкой гоняет тесты скриптов сбора и проверку ссылок (`scripts/check-dist-links.mjs`).

## Что лежит в репозитории

- `data/collection.json`, `data/derived.json` — метаданные коллекции, нужны для сборки.
- `public/derived/` — превью (около 46 МБ), отдаются сайтом.
- `data/originals/` — оригиналы (около 335 МБ), **не** в репозитории: слишком тяжёлые, скачиваются заново командой `npm run fetch`.
