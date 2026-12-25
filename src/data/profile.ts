// 소개 페이지와 프로젝트 페이지의 데이터를 읽는다.
// 내용은 profile.json, projects.json에 있고 글쓰기 화면(/admin/)에서 고친다.
// 여기서는 형식만 검사한다. 형식이 틀리면 빌드가 멈추고, 배포된 사이트는 그대로 남는다.
import { z } from 'astro/zod';
import profileJson from './profile.json';
import projectsJson from './projects.json';

const link = z.object({ label: z.string(), href: z.string() });

const publication = z.object({
	year: z.number(),
	kind: z.enum(['Journal', 'Conference', 'Thesis']),
	title: z.string(),
	titleEn: z.string().optional(),
	authors: z.array(z.string()),
	venue: z.string(),
	status: z.string().optional(),
	links: z.array(link).default([]),
});

const profile = z.object({
	eyebrow: z.string(),
	lead: z.string(),
	intro: z.string(),
	facts: z.array(z.object({ label: z.string(), value: z.string() })),
	publications: z.array(publication),
	projectsIntro: z.string(),
});

// state: 완료(done), 진행 중(active), 멈춤(stopped). 상태 표시의 색을 정한다.
const project = z.object({
	group: z.string(),
	name: z.string(),
	period: z.string().optional(),
	status: z.string(),
	state: z.enum(['done', 'active', 'stopped']),
	desc: z.string(),
	stack: z.array(z.string()).default([]),
	links: z.array(link).default([]),
	privateNote: z.string().optional(),
	// 적용처. 예) 피트인 2세대 AMR
	appliedTo: z.string().optional(),
	// 관련 글의 주소 이름(src/content/blog/<이름>.md)
	post: z.string().optional(),
	// true면 처음 화면의 주요 프로젝트에 나온다.
	featured: z.boolean().default(false),
});

export type Publication = z.infer<typeof publication>;
export type Project = z.infer<typeof project>;

export const PROFILE = profile.parse(profileJson);
export const FACTS = PROFILE.facts;
export const PUBLICATIONS = PROFILE.publications;

// 본인 이름은 논문 저자 목록에서 굵게 표시된다.
export const SELF_NAMES = ['손재락', 'J.-R. Son'];

export const PROJECTS = z.array(project).parse(projectsJson);

// 묶음은 이 순서로 보인다. 여기 없는 묶음은 맨 뒤에 붙는다. 묶음 안에서는 projects.json 순서를 따른다.
const GROUP_ORDER = [
	'작업장치 제어',
	'주행 제어',
	'관제와 편대',
	'안전과 센서',
	'조작 화면과 현장 장비',
	'연구와 강의',
];

export const FEATURED = PROJECTS.filter((p) => p.featured);

/** 이 글이 다루는 프로젝트. 글 머리에 상태와 기간을 보일 때 쓴다. */
export function projectOfPost(postId: string): Project | undefined {
	return PROJECTS.find((p) => p.post === postId);
}

export const PUB_KIND_LABEL = { Journal: '학술지', Conference: '학술대회', Thesis: '학위논문' } as const;

export function projectGroups(): { title: string; items: Project[] }[] {
	const titles = [...new Set([...GROUP_ORDER, ...PROJECTS.map((p) => p.group)])];
	return titles
		.map((title) => ({ title, items: PROJECTS.filter((p) => p.group === title) }))
		.filter((g) => g.items.length > 0);
}
