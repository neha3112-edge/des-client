import { PublicLayout, SpecializationDetail } from "@/components/public";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const title = slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  return {
    title: `MBA in ${title} Distance Education 2026 | Distance Education School`,
    description: `Complete guide for MBA in ${title} via distance education. Check universities, fees, eligibility, and career opportunities.`,
  };
}

export default async function MbaSpecializationPage({ params }) {
  const { slug } = await params;
  return (
    <PublicLayout>
      <SpecializationDetail slug={slug} parentSlug="mba" />
    </PublicLayout>
  );
}
