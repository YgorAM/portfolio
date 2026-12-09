import { describe, test, expect } from 'bun:test';
import { projects, experiences, skillCategories, pythonProject } from './portfolio';
describe('Informações verificadas do portfólio', () => {
  test('Python aparece em aprendizado, não entre conhecimentos aplicados', () => {
    const languages = skillCategories.find(category => category.title === 'Linguagens');
    expect(languages.learning).toEqual(['Python']);
    expect(languages.skills).not.toContain('Python');
  });
  test('Preserva cargos, empresas e períodos existentes', () => {
    expect(experiences.map(({title,company,period}) => ({title,company,period}))).toEqual([
      {title:'Auxiliar de Logística Pleno',company:'Venkuri Produtos Médicos',period:'mai/2024 – abr/2025'},
      {title:'Aprendiz em Logística',company:'Zenatur Transportes',period:'ago/2022 – jun/2023'},
    ]);
  });
  test('Usa os repositórios específicos fornecidos para os dois projetos', () => {
    expect(projects.map(project => project.github)).toEqual(['https://github.com/YgorAM/vectorverse-lab','https://github.com/YgorAM/banco-A3']);
    expect(projects[0].application).toBe('https://matrixacademy.vercel.app/');
    expect(projects[1].application).toBeUndefined();
  });
  test('Não inventa projeto Python ou repositório concluído', () => {
    expect(pythonProject.status).toBe('Em desenvolvimento');
    expect(pythonProject.github).toBeUndefined();
    expect(pythonProject.application).toBeUndefined();
  });
});
