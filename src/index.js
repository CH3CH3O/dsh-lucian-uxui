import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const inject = ['skills'];

export function apply(ctx) {
  const directory = fileURLToPath(new URL('../skills/lucian-uxui/', import.meta.url));
  const locator = join(directory, 'SKILL.md');
  const candidate = {
    name: 'lucian-uxui',
    description: '在离线组件库中搜索 Lucian UX/UI 界面组件并获取原始代码，用于界面设计和实现。',
    invocation: { modelInvocable: true, userInvocable: true },
    source: 'dsh-lucian-uxui', provider: 'dsh-lucian-uxui', rank: 500, locator, path: locator,
    resourceBase: { kind: 'directory', path: dirname(locator) },
  };
  return ctx.skills.registerProvider(() => ({
    name: 'dsh-lucian-uxui',
    async list() { return { candidates: [candidate], complete: true }; },
    async get(item) {
      if (item?.provider !== candidate.provider || item.locator !== locator) return undefined;
      const content = await readFile(locator, 'utf8');
      return { ...candidate, summary: candidate.description, content };
    },
  }));
}
