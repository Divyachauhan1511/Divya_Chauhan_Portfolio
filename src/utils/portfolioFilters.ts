import type { PlateKind, PortfolioProject, ProjectPlate } from '../data/portfolio';

export type ProjectFilterKey =
  | 'all'
  | 'residential'
  | 'commercial'
  | 'renders-moodboards'
  | 'space-planning-only';

export type PlateFilterKey = 'all' | PlateKind;

export interface InquiryFormInput {
  name: string;
  email: string;
  scope: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export function filterProjects(
  projects: PortfolioProject[],
  filter: ProjectFilterKey
): PortfolioProject[] {
  switch (filter) {
    case 'residential':
      return projects.filter((p) => p.category === 'Residential');
    case 'commercial':
      return projects.filter((p) => p.category === 'Commercial');
    case 'renders-moodboards':
      return projects.filter((p) => p.hasRendersAndMoodBoards);
    case 'space-planning-only':
      return projects.filter((p) => !p.hasRendersAndMoodBoards);
    case 'all':
    default:
      return projects;
  }
}

export function filterProjectPlates(
  plates: ProjectPlate[],
  kindFilter: PlateFilterKey
): ProjectPlate[] {
  if (kindFilter === 'all') {
    return plates;
  }
  return plates.filter((plate) => plate.kind === kindFilter);
}

export function getPortfolioStats(projects: PortfolioProject[]) {
  const totalProjects = projects.length;
  const residentialCount = projects.filter((p) => p.category === 'Residential').length;
  const commercialCount = projects.filter((p) => p.category === 'Commercial').length;
  const renderPlatesCount = projects.reduce(
    (sum, p) => sum + p.plates.filter((plate) => plate.kind === '3d-render').length,
    0
  );
  const moodBoardCount = projects.reduce(
    (sum, p) => sum + p.plates.filter((plate) => plate.kind === 'mood-board').length,
    0
  );
  const totalPlatesCount = projects.reduce((sum, p) => sum + p.plates.length, 0);

  return {
    totalProjects,
    residentialCount,
    commercialCount,
    renderPlatesCount,
    moodBoardCount,
    totalPlatesCount,
  };
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const trimmedEmail = input.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter an email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.scope.trim()) {
    errors.scope = 'Please select a project scope.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getAdjacentProjectId(
  projects: PortfolioProject[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  const idx = projects.findIndex((p) => p.id === currentId);
  if (idx === -1 || projects.length === 0) return null;
  if (direction === 'next') {
    return projects[(idx + 1) % projects.length].id;
  }
  return projects[(idx - 1 + projects.length) % projects.length].id;
}
