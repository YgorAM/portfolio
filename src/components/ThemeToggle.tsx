import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
const ThemeToggle = () => {
  const [choice,setChoice] = useState<string | null>(()=>localStorage.getItem('theme'));
  const [systemDark,setSystemDark] = useState(()=>window.matchMedia('(prefers-color-scheme: dark)').matches);
  const dark = choice ? choice==='dark' : systemDark;
  useEffect(()=>{
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (event: MediaQueryListEvent)=>setSystemDark(event.matches);
    media.addEventListener('change',listener);
    return ()=>media.removeEventListener('change',listener);
  },[]);
  useEffect(()=>{document.documentElement.classList.toggle('dark',dark);},[dark]);
  const toggle = ()=>{const next = dark?'light':'dark';localStorage.setItem('theme',next);setChoice(next);};
  return <Button variant="ghost" size="icon" onClick={toggle} aria-label={dark?'Ativar tema claro':'Ativar tema escuro'} title={dark?'Ativar tema claro':'Ativar tema escuro'}>{dark?<Sun className="h-4 w-4" />:<Moon className="h-4 w-4" />}</Button>;
};
export default ThemeToggle;
