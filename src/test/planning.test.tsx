import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import PlanningView from '../components/dashboard/PlanningView';
import { BrowserRouter } from 'react-router-dom';

// Mock the fetch API
global.fetch = vi.fn();

const mockContributors = [
  {
    id: '1',
    name: 'John Doe',
    role: 'Lead',
    plannedHours: {
      week1: [8, 8, 8, 8, 8],
      week2: [8, 8, 8, 8, 8],
      week3: [8, 8, 8, 8, 8],
      week4: [8, 8, 8, 8, 8],
    },
  },
];

const mockTimeEntries = [];

describe('PlanningView', () => {
  it('renders loading state initially', () => {
    render(
      <BrowserRouter>
        <PlanningView />
      </BrowserRouter>
    );
    expect(screen.getByRole('status', { hidden: true })).toBeDefined();
  });

  it('renders planning data correctly after fetch', async () => {
    (fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        contributors: mockContributors,
        timeEntries: mockTimeEntries,
      }),
    });

    render(
      <BrowserRouter>
        <PlanningView />
      </BrowserRouter>
    );

    // Wait for data to load
    const nameElement = await screen.findByText('John Doe');
    expect(nameElement).toBeDefined();
    expect(screen.getByText('Lead')).toBeDefined();
    
    // Check for weekly total (40h)
    expect(screen.getAllByText('40h')).toBeDefined();
  });

  it('shows error message on fetch failure', async () => {
    (fetch as any).mockResolvedValueOnce({
      ok: false,
    });

    render(
      <BrowserRouter>
        <PlanningView />
      </BrowserRouter>
    );

    const errorHeading = await screen.findByText('No Planning Data Found');
    expect(errorHeading).toBeDefined();
  });
});