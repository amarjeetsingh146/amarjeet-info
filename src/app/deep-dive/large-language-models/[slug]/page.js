import Link from 'next/link';
import fs from 'node:fs';
import path from 'node:path';
import StepContent from '@/components/StepContent';

const stepsDirectory = path.join(process.cwd(), 'src', 'data', 'large-language-models-steps');

function getStepSlugs() {
  return fs.readdirSync(stepsDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.mdx'))
    .map((entry) => entry.name.slice(0, -4));
}

export function generateStaticParams() {
  return getStepSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  
  const title = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return {
    title: `${title} | LLM Engineering`,
  };
}

export default async function LLMEngineeringSlugPage({ params }) {
  const { slug } = await params;

  return (
    <div className="article">
      <Link 
        href="/deep-dive/large-language-models" 
        className="inline-flex items-center gap-1 text-[13px] text-[#888] hover:text-[#4b86b4] mb-8 font-bold tracking-[1px] uppercase transition-colors"
      >
        <span className="text-[14px]">←</span> Back
      </Link>
      
      <div className="mb-12">
        <StepContent folder="large-language-models-steps" stepId={slug} />
      </div>
    </div>
  );
}
