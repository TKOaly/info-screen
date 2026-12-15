'use server';
import { updateTag } from 'next/cache';

const ENDPOINT = 'https://jobs.tko-aly.fi/api/companies/partners';
const fetchTag = 'sponsors';

export type SponsorData = {
	name: {
		xx: string;
	};
	logoUrl?: string;
};

export const getSponsorData = async (): Promise<SponsorData[]> => {
	'use server';
	const response = await fetch(ENDPOINT, {
		next: {
			tags: [fetchTag],
			revalidate: 3600,
		},
	});
	return response.json() as Promise<SponsorData[]>;
};
export const revalidateSponsorData = async () => updateTag(fetchTag);
