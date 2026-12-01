/**
 * Content Collections. Each collection keeps one folder per locale:
 *   src/content/<collection>/<locale>/<slug>.md   →   entry id "<locale>/<slug>"
 * The same <slug> in en/, ja/ and es/ is the same item in three languages.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { dsaPatterns } from './lib/dsa';

/** ja/es copy is machine-drafted and stays 'draft' until Santino approves it. */
const translationStatus = z.enum(['draft', 'approved']);

/** Month precision, e.g. "2022-11", or a year alone, e.g. "2026". */
const yearMonth = z
	.string()
	.regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Use "YYYY" or "YYYY-MM", e.g. "2022-11"');

const markdownIn = (collection: string) =>
	glob({ pattern: '*/[^_]*.{md,mdx}', base: `./src/content/${collection}` });

const projects = defineCollection({
	loader: markdownIn('projects'),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			stack: z.array(z.string()).nonempty(),
			role: z.string(),
			/** When the project was built or launched; used for ordering. */
			date: yearMonth,
			/** Hackathon or event the project was built at, e.g. "ETHGlobal Tokyo 2026". */
			event: z.string().optional(),
			repo: z.url().optional(),
			demo: z.url().optional(),
			/** Event showcase or submission page. */
			showcase: z.url().optional(),
			/** Project image, relative to the entry, e.g. ../../../assets/projects/x.png. */
			cover: image().optional(),
			/** Required with `cover`: describes the image for screen readers. */
			coverAlt: z.string().optional(),
			/** One line under the cover when it is shown with a gallery: what it shows and why it matters. */
			coverCaption: z.string().optional(),
			/**
			 * More pictures after the cover: at most 2, so a project has 3 pictures in all.
			 * The images are shared by every locale; `alt` and `caption` are translated.
			 */
			gallery: z
				.array(z.object({ image: image(), alt: z.string().min(1), caption: z.string().min(1) }))
				.max(2)
				.optional(),
			translationStatus,
		})
			.refine((data) => !data.cover || data.coverAlt, {
				message: 'A project with a cover image needs coverAlt text.',
				path: ['coverAlt'],
			})
			.refine((data) => !data.gallery?.length || data.cover, {
				message: 'A gallery needs a cover: the cover is the first picture.',
				path: ['gallery'],
			}),
});

const experience = defineCollection({
	loader: markdownIn('experience'),
	schema: z.object({
		company: z.string(),
		role: z.string(),
		/** Groups the timeline: software roles vs. construction and energy roles. */
		sector: z.enum(['software', 'construction-energy']),
		location: z.string().optional(),
		start: yearMonth,
		/** Omit for a current role ("present"). */
		end: yearMonth.optional(),
		highlights: z.array(z.string()).default([]),
		translationStatus,
	}),
});

const education = defineCollection({
	loader: markdownIn('education'),
	schema: z.object({
		institution: z.string(),
		program: z.string(),
		location: z.string().optional(),
		start: yearMonth.optional(),
		end: yearMonth.optional(),
		translationStatus,
	}),
});

const certifications = defineCollection({
	loader: markdownIn('certifications'),
	schema: z.object({
		title: z.string(),
		issuer: z.string(),
		/** Completion date. A day ("2026-04-23") is optional; it orders same-month items but is not shown. */
		date: z
			.string()
			.regex(/^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/, 'Use "YYYY", "YYYY-MM" or "YYYY-MM-DD"'),
		/** Expiry date, for certifications that lapse; shown as "Expired …" once past. */
		expires: yearMonth.optional(),
		/** Verification page. */
		url: z.url().optional(),
		translationStatus,
	}),
});

/**
 * DSA practice problems. The Markdown body is the Python solution (one fenced code block);
 * the code is the same in every locale, only the text fields are translated.
 */
const dsa = defineCollection({
	loader: markdownIn('dsa'),
	schema: z.object({
		title: z.string(),
		/** The problem in one or two sentences. */
		problem: z.string(),
		/** Which group the problem belongs to on the page. */
		pattern: z.enum(dsaPatterns),
		/** Position inside the whole page; keep it the same in every locale. */
		order: z.number().int().positive(),
		/** 1) The data structure or algorithm needed. */
		needed: z.string(),
		/** 2) Time and space complexity, each with its reason. */
		time: z.string(),
		space: z.string(),
		translationStatus,
	}),
});

/** Free-form page copy (Home, About): the Markdown body is the page text. */
const pages = defineCollection({
	loader: markdownIn('pages'),
	schema: z.object({
		title: z.string(),
		/** Meta description for search results and link previews. */
		description: z.string(),
		/** Home page: short list of current focus areas. */
		focusAreas: z.array(z.string()).optional(),
		/** Projects page: work in progress, shown above the finished projects. No repo links. */
		building: z.array(z.object({ title: z.string(), summary: z.string() })).optional(),
		/** Projects page: the next two or so projects, from the learning-projects order. */
		nextUp: z.array(z.object({ title: z.string(), summary: z.string() })).optional(),
		translationStatus,
	}),
});

export const collections = { projects, experience, education, certifications, dsa, pages };
