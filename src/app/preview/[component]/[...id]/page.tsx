import {
	renderButton,
	renderExperience,
	renderHero,
	renderResume,
} from "@/components";
import {
	getButton,
	getExperience,
	getHero,
	getResume,
} from "@/utils/contentful";
import { ExperienceType } from "@/utils/contentful/resume/experience";
import { notFound } from "next/navigation";

type PreviewPageType = Promise<{
	component: "button" | "hero" | "resume" | ExperienceType;
	id: string[];
}>;

export async function generateStaticParams() {
	return [{ component: "_", id: ["_"] }];
}

export default async function PreviewPage({
	params,
}: {
	params: PreviewPageType;
}) {
	if (process.env.NODE_ENV === "production") {
		notFound();
	}

	const { component, id } = await params;
	const entryId = Array.isArray(id) ? id.join("/") : id;

	switch (component) {
		case "button":
			return await renderButton({ button: await getButton(entryId) });
		case "personalExperience":
		case "professionalExperience":
			return await renderExperience(
				await getExperience(entryId, component)
			);
		case "hero":
			return await renderHero({ hero: await getHero(entryId) });
		case "resume":
			return await renderResume(await getResume(entryId));
		default:
			notFound();
	}
}
