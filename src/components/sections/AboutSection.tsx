import { GraduationCap, Target, Briefcase } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
const AboutSection = () => <section id="sobre" className="section-padding">
  <div className="page-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
    <SectionHeading number="01" label="Sobre mim" title="Aprendizado contínuo. Soluções práticas." />
    <div className="space-y-7 text-muted-foreground">
      <p className="text-lg leading-8">Sou estudante de <strong className="font-semibold text-foreground">Sistemas de Informação na Universidade São Judas Tadeu</strong>. Tenho interesse em desenvolvimento de software, resolução de problemas e em transformar o aprendizado em projetos práticos.</p>
      <p className="leading-7">Minha experiência profissional anterior é na área de logística. Essa trajetória contribuiu para desenvolver organização, análise de informações, acompanhamento de processos e atenção aos detalhes — competências que levo para minha formação em tecnologia.</p>
      <div className="grid gap-4 border-t border-border pt-6 sm:grid-cols-3">{[{icon:GraduationCap,text:'Formação em tecnologia'},{icon:Target,text:'Resolução de problemas'},{icon:Briefcase,text:'Experiência em logística'}].map(item=><div key={item.text} className="flex items-start gap-2.5 text-sm leading-6"><item.icon className="mt-1 h-4 w-4 shrink-0 text-primary" /><span>{item.text}</span></div>)}</div>
    </div>
  </div>
</section>;
export default AboutSection;
