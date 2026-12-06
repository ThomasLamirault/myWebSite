import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FactoryScene } from '@/components/scenes/FactoryScene';
import { sofaChapter } from '@/content';

describe('FactoryScene', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the Factory Scene SVG and all four stage controls with Spec selected by default', () => {
    render(<FactoryScene content={sofaChapter} />);

    expect(screen.getByRole('img', { name: sofaChapter.sceneAriaLabel })).toBeInTheDocument();

    for (const stage of sofaChapter.stages) {
      expect(
        screen.getByRole('button', { name: new RegExp(stage.label, 'i') }),
      ).toBeInTheDocument();
    }

    expect(screen.getByRole('button', { name: /spec/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(sofaChapter.stages[0].caption)).toBeInTheDocument();
  });

  it('updates the highlighted stage and caption when clicking each SoFa stage', () => {
    render(<FactoryScene content={sofaChapter} />);

    const testStageButton = screen.getByRole('button', { name: /^test$/i });
    fireEvent.click(testStageButton);

    expect(testStageButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /^spec$/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByText(sofaChapter.stages[2].caption)).toBeInTheDocument();

    const deployStageButton = screen.getByRole('button', { name: /^deploy$/i });
    fireEvent.click(deployStageButton);

    expect(deployStageButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(sofaChapter.stages[3].caption)).toBeInTheDocument();
  });

  it('runs deterministically through Spec → Code → Test → Deploy when clicking Trigger Build and finishes with Deployed to Vercel ✓', () => {
    render(<FactoryScene content={sofaChapter} stageDurationMs={300} />);

    const triggerButton = screen.getByRole('button', { name: /trigger build/i });
    fireEvent.click(triggerButton);

    // Stage 1: Spec
    expect(screen.getByRole('button', { name: /^spec$/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(sofaChapter.stages[0].terminalOutput)).toBeInTheDocument();

    // Stage 2: Code
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByRole('button', { name: /^code$/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(sofaChapter.stages[1].terminalOutput)).toBeInTheDocument();

    // Stage 3: Test
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByRole('button', { name: /^test$/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(sofaChapter.stages[2].terminalOutput)).toBeInTheDocument();

    // Stage 4: Deploy (still running, not deployed yet)
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByRole('button', { name: /^deploy$/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('status')).toHaveAttribute('data-build-state', 'running');
    expect(screen.getByRole('status')).not.toHaveTextContent('Deployed to Vercel ✓');

    // Completed -> Deployed to Vercel ✓
    act(() => {
      vi.advanceTimersByTime(300);
    });

    const statusReadout = screen.getByRole('status');
    expect(statusReadout).toHaveAttribute('data-build-state', 'deployed');
    expect(statusReadout).toHaveTextContent('Deployed to Vercel ✓');
  });

  it('allows triggering another build after a completed run', () => {
    render(<FactoryScene content={sofaChapter} stageDurationMs={200} />);

    const triggerButton = screen.getByRole('button', { name: /trigger build/i });
    fireEvent.click(triggerButton);

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByRole('status')).toHaveAttribute('data-build-state', 'deployed');

    // Re-trigger
    fireEvent.click(screen.getByRole('button', { name: /trigger build/i }));
    expect(screen.getByRole('status')).toHaveAttribute('data-build-state', 'running');
    expect(screen.getByRole('button', { name: /^spec$/i })).toHaveAttribute('aria-pressed', 'true');
  });
});
