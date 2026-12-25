// 사이트 전역 정보. 이름, 소개, 연락처, 메뉴는 여기만 고치면 모든 페이지에 반영된다.

export const SITE_TITLE = '손재락';
export const SITE_TITLE_EN = 'Jaerak Son';
export const SITE_DESCRIPTION =
	'이동로봇의 제어와 자율주행 소프트웨어를 개발하는 로봇 엔지니어 손재락의 블로그와 프로젝트.';

export const AUTHOR = {
	name: '손재락',
	nameEn: 'Jaerak Son',
	email: 'jr@pitin-ev.com',
	github: 'https://github.com/mach0312',
	orcid: 'https://orcid.org/0009-0009-8065-9318',
};

export const NAV = [
	{ href: '/', label: '소개' },
	{ href: '/blog/', label: '블로그' },
	{ href: '/projects/', label: '프로젝트' },
];

// 블로그 토픽. 글 frontmatter의 topic 값은 이 중 하나여야 한다.
export const TOPICS = ['Research', 'Engineering', 'Note', 'Retrospect'] as const;
export type Topic = (typeof TOPICS)[number];
