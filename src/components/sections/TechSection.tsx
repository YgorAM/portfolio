import { Code2, PanelsTopLeft, Database, Wrench, Sparkles } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { skillCategories } from '@/lib/portfolio';
const icons = [Code2, PanelsTopLeft, Database, Wrench];
const TechSection = () => <section id="tecnologias" className="section-padding border-y border-border bg-muted">
  <div className="page-container">
    <SectionHeading number="02" label="Habilidades e tecnologias" title="Minha base em desenvolvimento." description="Conhecimentos aplicados em projetos e estudos, com espaço para continuar evoluindo." />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{skillCategories.map((category,index)=>{const Icon = icons[index] ?? Code2; return <article key={category.title} className="rounded-lg border border-border bg-card p-6"><Icon className="mb-5 h-5 w-5 text-primary" /><h3 className="mb-4 font-semibold">{category.title}</h3><div className="flex flex-wrap gap-2">{category.skills.map(skill=><span key={skill} className="tech-tag">{skill}</span>)}</div>{category.learning.length>0 && <div className="mt-5"><p className="mb-2 text-xs text-muted-foreground">{category.title==='Linguagens'?'Em aprendizado':'Conhecimentos em desenvolvimento'}</p><div className="flex flex-wrap gap-2">{category.learning.map(skill=><span key={skill} className="tech-tag border-dashed">{skill}</span>)}</div></div>}</article>})}</div>
    <div className="mt-8 flex flex-col gap-4 border-t border-border pt-7 sm:flex-row sm:items-center"><div className="flex shrink-0 items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-primary" /> Áreas de interesse</div><div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">{['Inteligência Artificial','Automação','Análise de Dados','Desenvolvimento Back-end'].map(area=><span key={area}>{area}</span>)}</div></div>
  </div>
</section>;
export default TechSection;
