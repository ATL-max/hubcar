# CarHub 54

Одностраничный сайт авторазбора CarHub 54 (Новосибирск, ул. Игарская, 64 к3, бокс 1113а).

## Публикация на GitHub Pages

Готовый сайт лежит в папке `docs`. Собирать ничего не нужно.

1. Загрузите в репозиторий все файлы проекта, кроме папок `node_modules` и `dist`.
   На сайте GitHub: **Add file → Upload files**, перетащите файлы и папки, нажмите **Commit changes**.
2. Откройте **Settings → Pages**. В поле **Source** выберите **Deploy from a branch**,
   ниже — ветку **main** и папку **/docs**. Нажмите **Save**.
3. Через пару минут сайт откроется по адресу `https://ВАШ_НИК.github.io/ИМЯ_РЕПОЗИТОРИЯ/`.

Другие настройки тоже подходят:

- папка **/ (root)** — `index.html` сам переведёт посетителя на `docs/`;
- **GitHub Actions** — сайт соберёт и опубликует `.github/workflows/deploy-pages.yml`.

### То же через git

```bash
git init -b main
git add .
git commit -m "CarHub 54"
git remote add origin https://github.com/ВАШ_НИК/ИМЯ_РЕПОЗИТОРИЯ.git
git push -u origin main
```

### Если всё равно белый экран

- Обновите страницу без кеша: Ctrl + F5 (на Mac — Cmd + Shift + R).
- Проверьте, что в репозитории есть файл `docs/index.html`, а рядом с ним папки `docs/images` и `docs/fonts`.
- Проверьте, что файлы лежат в корне репозитория, а не внутри ещё одной папки.

## Как менять сайт

Цены, шутки и подписи к деталям — в `src/data/site.ts`, тексты разделов — в `src/components`,
картинки — в `public/images`. Экран «18+» отключается там же, в `site.ts`: `GATE` → `enabled: false`.

Блок **«Разделись полностью»** синхронизируется с каналом **MAX** (`https://max.ru/channel_carhub54`) через `scripts/sync-max.mjs`:
- на GitHub каждые 30 минут запускается `.github/workflows/sync-donors.yml`, подтягивает новые посты и фото и обновляет `docs/`;
- локально можно обновить вручную командой `node scripts/sync-max.mjs`.
Нужен Node.js 22.12 или новее.

```bash
npm ci
npm run dev                                      # просмотр во время работы
npx vite build --outDir docs --emptyOutDir       # обновить готовый сайт в docs
```

После правок обязательно выполните последнюю команду и загрузите папку `docs` на GitHub.
Без этого на сайте останется старая версия (кроме варианта с GitHub Actions: он собирает сайт сам).

## Свой домен

Адрес указывается в **Settings → Pages → Custom domain**. Берите отдельный поддомен,
например `promo.carhub54.ru`: на `carhub54.ru` уже работает магазин.
Чтобы домен не сбрасывался, создайте файл `public/CNAME` с этим адресом и обновите `docs`.
