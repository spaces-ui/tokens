# @spaces-ui/tokens

Дизайн-токени для [Spaces UI](https://github.com/spaces-ui/ui): кольори, розміри, типографіка,
тіні та анімації. Збираються у формати `css`, `scss`, `less`, `pcss`, `styl`, `js` і `json`.

[English version](README.md)

## Теми

| Тема                               | Опис                                    |
| ---------------------------------- | --------------------------------------- |
| `spacesBase`, `spacesBaseDark`     | Базова тема (Android-подібні платформи) |
| `spacesIOS`, `spacesIOSDark`       | Платформа iOS                           |
| `spacesWeb`, `spacesWebDark`       | Десктопний веб                          |
| `paradigmBase`, `paradigmBaseDark` | Альтернативна нейтральна базова тема    |

## Використання

```sh
npm i @spaces-ui/tokens
```

### CSS-змінні

```css
@import '@spaces-ui/tokens/themes/spacesBase/cssVars/declarations/onlyVariables.css';

.card {
  background: var(--spaces--color_background_content);
  padding: var(--spaces--size_base_padding_horizontal--regular);
}
```

### JS / TS

```ts
import { spacesBaseTheme } from '@spaces-ui/tokens/themes/spacesBase';
```

## Локальна збірка

```sh
yarn install
yarn build   # пакет збирається в dist/
yarn test
```

Публікувати потрібно з `dist/` (`cd dist && npm publish`), а не з кореня репозиторію.

## Ліцензія

MIT, див. [LICENSE](LICENSE).
