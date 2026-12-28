import { pageMetadata } from '@/lib/seo';
import { SolutionPage } from '@/components/SolutionPage';
import { getSolutionPage } from '@/lib/solution-pages';

// Content: src/lib/solution-pages.ts. Menu entry: src/lib/solutions.ts.
const page = getSolutionPage('/product-personalizer');

export const metadata = pageMetadata({
  title: page.title,
  description: page.description,
  keywords: page.keywords,
  path: page.path,
  image: '/og/default.png',
});

export default function ProductPersonalizerPage() {
  return <SolutionPage page={page} />;
}
