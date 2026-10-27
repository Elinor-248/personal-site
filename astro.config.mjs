import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

const BASE = '/personal-site';

// Markdown 內文裡的 /images、/videos 等站內路徑，build 時自動補上 base，
// 寫文章時照常寫 /images/... 即可。
function rehypePrefixBase() {
  const RAW_ATTR = /\b(src|href|poster)="\/(?!\/|personal-site\/)/g;
  const walk = (node) => {
    // 內文手寫的 <img>/<video> 會以 raw 節點保留，直接改字串
    if (node.type === 'raw' && typeof node.value === 'string') {
      node.value = node.value.replace(RAW_ATTR, `$1="${BASE}/`);
    }
    if (node.type === 'element' && node.properties) {
      for (const attr of ['src', 'href', 'poster']) {
        const v = node.properties[attr];
        if (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') && !v.startsWith(BASE + '/')) {
          node.properties[attr] = BASE + v;
        }
      }
    }
    node.children?.forEach(walk);
  };
  return walk;
}

export default defineConfig({
  site: 'https://elinor-248.github.io',
  base: BASE,
  integrations: [mdx()],
  markdown: {
    rehypePlugins: [rehypePrefixBase],
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
