    import { useState, useMemo, useCallback } from 'react';

export function useProjectFilter(projects) {
  const [selectedDiscipline, setSelectedDiscipline] = useState('All');

  const selectDiscipline = useCallback((discipline) => {
    setSelectedDiscipline(discipline);
  }, []);

  const disciplines = useMemo(() => {
    const unique = new Set(projects.map((item) => item.discipline));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedDiscipline === 'All') return projects;
    return projects.filter((item) => item.discipline === selectedDiscipline);
  }, [projects, selectedDiscipline]);

  return {
    selectedDiscipline,
    selectDiscipline,
    disciplines,
    filteredProjects,
  };
}