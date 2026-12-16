import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThemeToggle from './ThemeToggle';

const sections = [{id:'inicio',label:'Início'}, {id:'sobre',label:'Sobre'}, {id:'tecnologias',label:'Tecnologias'}, {id:'projetos',label:'Projetos'}, {id:'experiencia',label:'Experiência'}, {id:'formacao',label:'Formação'}];
const Navigation = () => {
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState('inicio');
  useEffect(() => {
    const onScroll = () => {
      const current = [...sections, { id: 'contato', label: 'Contato' }].filter(s => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) <= 140).reverse()[0];
      if (current) setActive(current.id);
    };
    onScroll(); window.addEventListener('scroll',onScroll,{passive:true});
    return () => window.removeEventListener('scroll',onScroll);
  },[]);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:bg-background focus:p-4">Pular para o conteúdo</a>
    <div className="page-container flex h-20 items-center justify-between gap-4">
      <a href="#inicio" onClick={()=>setOpen(false)} aria-label="Ygor Amaral, início" className="text-xl font-bold">ya<span className="text-primary">.</span></a>
      <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">{sections.map(s=><a key={s.id} href={`#${s.id}`} aria-current={active===s.id?'location':undefined} className={`text-sm font-medium transition-colors hover:text-primary ${active===s.id?'text-primary':'text-muted-foreground'}`}>{s.label}</a>)}</nav>
      <div className="flex items-center gap-2"><ThemeToggle /><Button asChild variant="outline" className="hidden sm:inline-flex"><a href="#contato">Vamos conversar <ArrowUpRight /></a></Button><Button variant="ghost" size="icon" className="lg:hidden" aria-label={open?'Fechar menu':'Abrir menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open?<X />:<Menu />}</Button></div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Navegação móvel" className="border-t border-border bg-background px-6 py-4 lg:hidden">{[...sections,{id:'contato',label:'Contato'}].map(s=><a key={s.id} href={`#${s.id}`} onClick={()=>setOpen(false)} className="block py-3 text-sm font-medium hover:text-primary">{s.label}</a>)}</nav>}
  </header>;
};
export default Navigation;
