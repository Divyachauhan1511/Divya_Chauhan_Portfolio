import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_PROJECTS, DECK_SLIDES } from '../data/portfolio';
import {
  filterProjects,
  filterProjectPlates,
  getPortfolioStats,
  validateInquiryForm,
  getAdjacentProjectId,
} from './portfolioFilters';

test('portfolio contains all 6 projects and 25 deck slides', () => {
  assert.equal(PORTFOLIO_PROJECTS.length, 6);
  assert.equal(DECK_SLIDES.length, 25);
});

test('filterProjects accurately slices residential, commercial, and render projects', () => {
  assert.equal(filterProjects(PORTFOLIO_PROJECTS, 'all').length, 6);
  assert.equal(filterProjects(PORTFOLIO_PROJECTS, 'residential').length, 5);
  assert.equal(filterProjects(PORTFOLIO_PROJECTS, 'commercial').length, 1);
  assert.equal(filterProjects(PORTFOLIO_PROJECTS, 'renders-moodboards').length, 3);
  assert.equal(filterProjects(PORTFOLIO_PROJECTS, 'space-planning-only').length, 3);
});

test('filterProjectPlates separates space plans, 3D renders, and mood boards', () => {
  const shilp = PORTFOLIO_PROJECTS.find((p) => p.id === 'shilp-serene');
  assert.ok(shilp);
  assert.equal(filterProjectPlates(shilp.plates, 'all').length, 8);
  assert.equal(filterProjectPlates(shilp.plates, 'space-plan').length, 1);
  assert.equal(filterProjectPlates(shilp.plates, '3d-render').length, 4);
  assert.equal(filterProjectPlates(shilp.plates, 'mood-board').length, 3);
});

test('getPortfolioStats computes accurate counts across projects', () => {
  const stats = getPortfolioStats(PORTFOLIO_PROJECTS);
  assert.equal(stats.totalProjects, 6);
  assert.equal(stats.residentialCount, 5);
  assert.equal(stats.commercialCount, 1);
  assert.equal(stats.moodBoardCount, 6);
  assert.equal(stats.renderPlatesCount, 7);
});

test('validateInquiryForm rejects empty or invalid inputs and accepts complete inquiries', () => {
  const invalid = validateInquiryForm({
    name: '',
    email: 'not-an-email',
    scope: '',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.scope);
  assert.ok(invalid.errors.message);

  const valid = validateInquiryForm({
    name: 'Aarav Patel',
    email: 'aarav@studio.in',
    scope: 'Residential Interior',
    message: 'Looking for space planning and 3D renders for a 3BHK in Ahmedabad.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('getAdjacentProjectId wraps cleanly in both directions', () => {
  assert.equal(getAdjacentProjectId(PORTFOLIO_PROJECTS, 'aadhvan-shine', 'prev'), 'office-space-plan');
  assert.equal(getAdjacentProjectId(PORTFOLIO_PROJECTS, 'office-space-plan', 'next'), 'aadhvan-shine');
  assert.equal(getAdjacentProjectId(PORTFOLIO_PROJECTS, 'shilp-serene', 'next'), 'arise-vibrant');
});
