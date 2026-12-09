import { Briefcase, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { experiences } from '@/lib/portfolio';
const ExperienceSection = () => <section id="experiencia" className="section-padding border-y border-border bg-muted">
  <div className="page-container grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
    <div><SectionHeading number="04" label="Experiência profissional" title="Uma trajetória que também constrói habilidades." /><p className="max-w-sm text-sm leading-7 text-muted-foreground">Experiência em logística e competências transferíveis para tecnologia: organização, análise de informações, controle de processos, identificação de inconsistências e atenção aos detalhes.</p></div>
    <div>{experiences.map((exp,index)=><article key={exp.company} className={`relative border-l border-border pb-10 pl-7 ${index===experiences.length-1?'pb-0':''}`}><div className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background"><Briefcase className="h-3 w-3 text-primary" /></div><p className="mb-3 text-xs font-medium text-muted-foreground">{exp.period}</p><h3 className="text-xl font-semibold">{exp.title}</h3><p className="mt-1 text-sm font-medium text-primary">{exp.company}</p><p className="mt-4 text-sm leading-7 text-muted-foreground">{exp.description}</p><p className="mt-3 text-sm leading-7 text-muted-foreground">{exp.skills}</p></article>)}</div>
  </div>
</section>;
export default ExperienceSection;
