import { PublicLayout, BlogPost } from "@/components/public";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
    .replace("Mba", "MBA")
    .replace("Mca", "MCA")
    .replace("Bba", "BBA")
    .replace("Bca", "BCA")
    .replace("Ugc", "UGC")
    .replace("Deb", "DEB");

  return {
    title: `${title} | Distance Education School Blog`,
    description: `Read the complete guide on ${title}. Expert insights on distance education, university selection, and career opportunities in India.`,
    openGraph: {
      title: `${title} | Distance Education School Blog`,
      description: `Expert guide on ${title} for 2026. Distance education tips, university comparisons, and career advice.`,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  return (
    <PublicLayout>
      <BlogPost slug={slug} />
    </PublicLayout>
  );
}
