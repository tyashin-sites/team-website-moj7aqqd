import { pageMetadata } from '@/lib/seo';
import { SolutionPage } from '@/components/SolutionPage';
import { getSolutionPage } from '@/lib/solution-pages';

// Content: src/lib/solution-pages.ts. Menu entry: src/lib/solutions.ts.
const page = getSolutionPage('/3d-product-rendering');

export const metadata = pageMetadata({
  title: page.title,
  description: page.description,
  keywords: page.keywords,
  path: page.path,
  image: '/og/default.png',
});

export default function ProductRenderingPage() {
  return <SolutionPage page={page} />;
}
