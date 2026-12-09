import CodeChrome from '@/components/code/CodeChrome';
import Hero from '@/components/code/sections/Hero';
import Services from '@/components/code/sections/Services';
import ParaQue from '@/components/code/sections/ParaQue';
import Portfolio from '@/components/code/sections/Portfolio';

export default function Inicio() {
  return (
    <CodeChrome>
      <Hero />
      <Services />
      <ParaQue />
      <Portfolio />
    </CodeChrome>
  );
}
