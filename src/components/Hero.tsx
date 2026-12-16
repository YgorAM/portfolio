import { Button } from '@/components/ui/button';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Code2 } from 'lucide-react';
import profilePhoto from '@/assets/ygor-profile.jpg.asset.json';

const Hero = () => (
  <section id="inicio" className="relative border-b border-border pt-36 pb-12 sm:pt-44 sm:pb-14">
    <div className="page-container">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <div className="mb-9 flex items-center gap-2 text-sm font-medium text-primary"><Code2 className="h-4 w-4" /> Desenvolvimento de software</div>
          <h1 className="text-5xl font-semibold leading-tight sm:text-7xl lg:text-8xl">Ygor Amaral<span className="text-primary">.</span></h1>
          <h2 className="mt-5 text-xl font-medium leading-relaxed sm:text-2xl">Estágio em Desenvolvimento de Software <span className="text-border">|</span> Sistemas de Informação</h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">Estudante de Sistemas de Informação, interessado em desenvolvimento de software e na criação de soluções utilizando tecnologia. Estou constantemente aprimorando meus conhecimentos em programação, bancos de dados, automação e inteligência artificial.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg"><a href="#projetos">Conhecer projetos <ArrowDown /></a></Button>
            <Button asChild variant="outline" size="lg"><a href="https://github.com/YgorAM" target="_blank" rel="noopener noreferrer"><Github /> GitHub <ArrowUpRight /></a></Button>
            <Button asChild variant="outline" size="lg"><a href="https://www.linkedin.com/in/ygor-amaral30" target="_blank" rel="noopener noreferrer"><Linkedin /> LinkedIn <ArrowUpRight /></a></Button>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-none">
          <img src={profilePhoto.url} alt="Ygor Amaral" className="aspect-square w-full rounded-lg border border-border object-cover object-center" loading="eager" />
        </div>
      </div>
      <div className="mt-14 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:mt-16 sm:flex-row">
        <span>Sistemas de Informação · Universidade São Judas Tadeu</span>
        <a href="#contato" className="flex items-center gap-2 font-medium text-primary">Em busca de uma oportunidade de estágio <ArrowUpRight className="h-3.5 w-3.5" /></a>
      </div>
    </div>
  </section>
);
export default Hero;
