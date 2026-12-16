import { describe, test, expect } from 'bun:test';
import { projects, experiences, skillCategories, education, completedCourses, ongoingCourses } from './portfolio';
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
  test('Descreve a Venkuri com o resultado informado', () => {
    expect(experiences[0].description).toBe('Reduzi divergências de estoque, elevando a integridade do inventário a 98% no fim de 2024.');
  });
  test('Usa os repositórios específicos fornecidos para os dois projetos', () => {
    expect(projects.map(project => project.github)).toEqual(['https://github.com/YgorAM/vectorverse-lab','https://github.com/YgorAM/banco-A3']);
    expect(projects[0].application).toBe('https://matrixacademy.vercel.app/');
    expect(projects[1].application).toBeUndefined();
  });
  test('Lista a formação com instituição e período informados', () => {
    expect(education).toEqual({
      degree: 'Bacharelado em Sistemas de Informação',
      institution: 'Universidade São Judas Tadeu',
      period: 'fev/2025 – dez/2028 (previsão)',
    });
  });
  test('Lista apenas os cursos concluídos e em andamento informados', () => {
    expect(completedCourses).toEqual(['Banco de Dados SQL do Zero ao Avançado','Aprenda Java em 7 Dias + Projetos Reais','Six Sigma White Belt']);
    expect(ongoingCourses).toEqual([{ name: 'Aprendendo com Python', provider: 'Enap / Escola Virtual de Governo' }]);
  });
});
