import { ArrowUpRight, Github, Linkedin, Mail, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionHeading from '@/components/SectionHeading';
const contacts = [{label:'GitHub',href:'https://github.com/YgorAM',icon:Github}, {label:'LinkedIn',href:'https://www.linkedin.com/in/ygor-amaral30',icon:Linkedin}, {label:'Portfólio',href:'https://ygoramaral.onrender.com/',icon:Globe}];
const Footer = () => <footer id="contato">
  <div className="page-container section-padding grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
    <div><SectionHeading number="06" label="Contato" title="Vamos construir algo juntos?" /><p className="max-w-md leading-7 text-muted-foreground">Busco uma oportunidade de estágio em TI e desenvolvimento de software para aprender, colaborar e contribuir com soluções práticas.</p></div>
    <div className="flex flex-col justify-center gap-6"><a href="mailto:ygoramaral30@gmail.com" className="flex items-center gap-3 border-b border-border pb-6 text-base font-medium transition-colors hover:text-primary sm:text-lg"><Mail className="h-5 w-5 shrink-0 text-primary" /><span className="min-w-0 break-all">ygoramaral30@gmail.com</span><ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-primary" /></a><div className="flex flex-wrap gap-3">{contacts.map(contact=><Button key={contact.label} asChild variant="outline"><a href={contact.href} target="_blank" rel="noopener noreferrer"><contact.icon />{contact.label}<ArrowUpRight /></a></Button>)}</div></div>
  </div>
  <div className="border-t border-border"><div className="page-container flex flex-col justify-between gap-3 py-6 text-xs text-muted-foreground sm:flex-row"><span>© {new Date().getFullYear()} Ygor Amaral</span><span>Desenvolvedor em formação. Sempre em evolução.</span><a href="#inicio" className="flex items-center gap-2 hover:text-primary">Voltar ao início <ArrowUpRight className="h-3 w-3" /></a></div></div>
</footer>;
export default Footer;
