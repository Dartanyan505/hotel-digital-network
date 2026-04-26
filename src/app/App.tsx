import { ScrollStory } from './components/ScrollStory';
import { ProofSection } from './components/ProofSection';
import { FlowSection } from './components/FlowSection';
import { SolutionsSection } from './components/SolutionsSection';
import { CTASection } from './components/CTASection';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollStory />
      <ProofSection />
      <FlowSection />
      <SolutionsSection />
      <CTASection />
    </div>
  );
}