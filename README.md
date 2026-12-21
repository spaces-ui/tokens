# @spaces-ui/tokens

Design tokens for [Spaces UI](https://github.com/spaces-ui/ui): colors, sizes, typography,
elevation and animation values, compiled to `css`, `scss`, `less`, `pcss`, `styl`, `js` and `json`.

[Українська версія](README.uk.md)

## Themes

| Theme                              | Description                         |
| ---------------------------------- | ----------------------------------- |
| `spacesBase`, `spacesBaseDark`     | Base theme (Android-like platforms) |
| `spacesIOS`, `spacesIOSDark`       | iOS platform                        |
| `spacesWeb`, `spacesWebDark`       | Desktop web                         |
| `paradigmBase`, `paradigmBaseDark` | Alternative neutral base theme      |

## Usage

```sh
npm i @spaces-ui/tokens
```

### CSS variables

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

## Building locally

```sh
yarn install
yarn build   # writes the package to dist/
yarn test
```

Publish from `dist/` (`cd dist && npm publish`), not from the repository root.

## License

MIT, see [LICENSE](LICENSE).
