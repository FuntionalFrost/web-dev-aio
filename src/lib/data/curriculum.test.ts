import { describe, expect, it } from 'vitest';
import { curriculum, getCurriculumByTrack, TRACK_ORDER } from './curriculum.js';
import { guides } from './guides.js';
import { snippets } from './snippets.js';
import { treeData } from './roadmap.js';
import { simulatorLoaders } from '#lib/simulators/index.js';

describe('Curriculum & Content Integrity', () => {
	it('has unique module IDs and hrefs with sequential 01..N numbering', () => {
		const ids = new Set<string>();
		const hrefs = new Set<string>();

		curriculum.forEach((mod, index) => {
			expect(ids.has(mod.id)).toBe(false);
			expect(hrefs.has(mod.href)).toBe(false);
			ids.add(mod.id);
			hrefs.add(mod.href);

			const expectedPrefix = `${String(index + 1).padStart(2, '0')}. `;
			expect(mod.title.startsWith(expectedPrefix)).toBe(true);
		});
	});

	it('groups every module cleanly under TRACK_ORDER', () => {
		const grouped = getCurriculumByTrack();
		expect(grouped.map((g) => g.track)).toEqual(TRACK_ORDER);
		const totalGrouped = grouped.reduce((acc, g) => acc + g.modules.length, 0);
		expect(totalGrouped).toBe(curriculum.length);
	});

	it('has matching guideHtml, snippet, and simulator loader for every curriculum module', () => {
		for (const mod of curriculum) {
			const routeKey = mod.href.replace(/^\//, '');
			const slug = routeKey.split('/')[1];

			expect(guides[routeKey], `Missing guide for ${routeKey}`).toBeTruthy();
			expect(snippets[routeKey]?.code, `Missing snippet for ${routeKey}`).toBeTruthy();
			expect(simulatorLoaders[slug], `Missing simulator loader for ${slug}`).toBeTypeOf('function');
		}
	});

	it('resolves every roadmap node labHref to a valid curriculum module', () => {
		for (const node of treeData) {
			if (node.labHref) {
				const matched = curriculum.find((m) => m.href === node.labHref);
				expect(matched, `Invalid roadmap labHref: ${node.labHref}`).toBeDefined();
				expect(node.labTitle).toBe(matched?.title);
			}
			for (const prereq of node.prerequisites) {
				expect(treeData.some((n) => n.id === prereq)).toBe(true);
			}
		}
	});
});
