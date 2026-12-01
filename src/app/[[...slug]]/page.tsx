import { Metadata } from "next";
import { notFound } from "next/navigation";

import { getPage, getPages } from "@/utils/contentful";
import {
	isTypeHero,
	isTypePageSection,
	isTypeResume,
} from "@/@types/contentful";
import renderHero from "@/components/hero";
import renderPageSection from "@/components/pageSection";
import renderResume from "@/components/resume";

type SlugPageType = Promise<{
	slug?: string[];
}>;

export async function generateStaticParams() {
	const pages = await getPages();

	return pages.map((page) => ({
		slug:
			page.fields.slug === "home"
				? []
				: page.fields.slug.split("/").filter(Boolean),
	}));
}

function resolveSlug(slug?: string[]): string {
	if (!slug || slug.length === 0) return "home";
	const joined = slug.join("/");
	if (joined === "home") notFound();
	return joined;
}

export async function generateMetadata({
	params,
}: {
	params: SlugPageType;
}): Promise<Metadata> {
	const { slug } = await params;
	const page = await getPage(resolveSlug(slug));

	if (!page) notFound();

	return {
		title: page.fields.title,
	};
}

export default async function SlugPage({ params }: { params: SlugPageType }) {
	const { slug } = await params;
	const page = await getPage(resolveSlug(slug));

	if (!page) notFound();

	const children: React.ReactNode[] = [];

	for (let i = 0; i < page.fields.content.length; i++) {
		const section = page.fields.content[i];

		if (!section) continue;
		else if (isTypeHero(section))
			children.push(await renderHero({ hero: section }));
		else if (isTypePageSection(section))
			children.push(
				await renderPageSection({ section: section, dark: i % 2 === 0 })
			);
		else if (isTypeResume(section))
			children.push(await renderResume(section));
	}

	return <>{children}</>;
}
