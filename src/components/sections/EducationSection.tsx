import { GraduationCap, BadgeCheck, BookOpen } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { education, completedCourses, ongoingCourses } from '@/lib/portfolio';

const EducationSection = () => (
  <section id="formacao" className="section-padding">
    <div className="page-container">
      <SectionHeading number="05" label="Formação e cursos" title="Estudo contínuo, do banco de dados à programação." />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <article className="rounded-lg border border-border bg-card p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-muted"><GraduationCap className="h-5 w-5 text-primary" /></span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">{education.degree}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{education.institution}</p>
                <p className="mt-3 text-xs font-medium text-muted-foreground">{education.period}</p>
              </div>
            </div>
          </article>
          <article className="rounded-lg border border-border bg-card p-6 sm:p-7">
            <h3 className="section-label mb-5 text-muted-foreground">Em andamento</h3>
            <ul className="flex flex-col gap-4">
              {ongoingCourses.map(course => (
                <li key={course.name} className="flex items-start gap-3">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{course.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{course.provider}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
        <article className="rounded-lg border border-border bg-card p-6 sm:p-7">
          <h3 className="section-label mb-5 text-muted-foreground">Concluídos</h3>
          <ul className="flex flex-col gap-4">
            {completedCourses.map(course => (
              <li key={course} className="flex items-start gap-3">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-sm leading-6">{course}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  </section>
);

export default EducationSection;
