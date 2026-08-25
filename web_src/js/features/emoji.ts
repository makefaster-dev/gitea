import {html} from '../utils/html.ts';

const {assetUrlPrefix, customEmojis} = window.config;

let emojiKeys: string[] = [];
const emojiMap: Record<string, string> = {};

// the emoji dataset is large, so it is only loaded when a completion component needs it
export async function loadEmojis(): Promise<void> {
  if (emojiKeys.length) return;
  const {default: emojis} = await import('../../../assets/emoji.json');

  const tempMap: Record<string, string> = {...customEmojis};
  for (const {emoji, aliases} of emojis) {
    for (const alias of aliases || []) {
      tempMap[alias] = emoji;
    }
  }

  emojiKeys = Object.keys(tempMap).sort((a, b) => {
    if (a === '+1' || a === '-1') return -1;
    if (b === '+1' || b === '-1') return 1;
    return a.localeCompare(b);
  });

  for (const key of emojiKeys) {
    emojiMap[key] = tempMap[key];
  }
}

export function getEmojiKeys() {
  return emojiKeys;
}

// retrieve HTML for given emoji name, requires loadEmojis to have completed
export function emojiHTML(name: string) {
  let inner;
  if (Object.hasOwn(customEmojis, name)) {
    inner = html`<img alt=":${name}:" src="${assetUrlPrefix}/img/emoji/${name}.png">`;
  } else {
    inner = emojiString(name);
  }
  return html`<span class="emoji" title=":${name}:">${inner}</span>`;
}

// retrieve string for given emoji name, requires loadEmojis to have completed
export function emojiString(name: string) {
  return emojiMap[name] || `:${name}:`;
}
