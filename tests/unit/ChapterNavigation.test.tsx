import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ChapterNavigation } from '@/components/navigation/ChapterNavigation';
import { chapterNavItems } from '@/content';

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void;

describe('ChapterNavigation', () => {
  let observerCallback: ObserverCallback | null = null;
  let observedElements: Element[] = [];
  const disconnectMock = vi.fn();

  beforeEach(() => {
    observerCallback = null;
    observedElements = [];
    disconnectMock.mockClear();

    class MockIntersectionObserver {
      constructor(callback: ObserverCallback) {
        observerCallback = callback;
      }

      observe = (element: Element) => {
        observedElements.push(element);
      };

      unobserve = vi.fn();
      disconnect = disconnectMock;
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function renderWithChapterLandmarks() {
    return render(
      <div>
        <ChapterNavigation items={chapterNavItems} />
        <main>
          <section id="profile">Profile</section>
          <section id="sofa">SoFa</section>
          <section id="credits">Credits</section>
          <section id="patronage">Patronage</section>
        </main>
      </div>,
    );
  }

  it('renders all four Chapter anchor links with expected hrefs and Profile active initially', () => {
    renderWithChapterLandmarks();

    const nav = screen.getByRole('navigation', { name: /chapter navigation/i });
    expect(nav).toHaveAttribute('data-surface-theme', 'light');

    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.textContent?.trim())).toEqual([
      'Profile',
      'SoFa',
      'Credits',
      'Support',
    ]);
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#profile',
      '#sofa',
      '#credits',
      '#patronage',
    ]);

    expect(screen.getByRole('link', { name: 'Profile' })).toHaveAttribute(
      'aria-current',
      'location',
    );
    expect(observedElements.map((el) => el.id)).toEqual([
      'profile',
      'sofa',
      'credits',
      'patronage',
    ]);
  });

  it('updates active Chapter and adapts surface theme when IntersectionObserver reports a dark Chapter', () => {
    renderWithChapterLandmarks();

    const sofaChapterEl = document.getElementById('sofa')!;
    expect(observerCallback).not.toBeNull();

    act(() => {
      const entry: IntersectionObserverEntry = {
        target: sofaChapterEl,
        isIntersecting: true,
        intersectionRatio: 0.72,
        boundingClientRect: sofaChapterEl.getBoundingClientRect(),
        intersectionRect: sofaChapterEl.getBoundingClientRect(),
        rootBounds: null,
        time: 0,
      };
      observerCallback!([entry]);
    });

    expect(screen.getByRole('link', { name: 'SoFa' })).toHaveAttribute('aria-current', 'location');
    expect(screen.getByRole('link', { name: 'Profile' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('navigation', { name: /chapter navigation/i })).toHaveAttribute(
      'data-surface-theme',
      'dark',
    );
  });

  it('updates active Chapter immediately when a visitor clicks a Chapter anchor', async () => {
    const user = userEvent.setup();
    renderWithChapterLandmarks();

    const creditsLink = screen.getByRole('link', { name: 'Credits' });
    await user.click(creditsLink);

    expect(creditsLink).toHaveAttribute('aria-current', 'location');
    expect(screen.getByRole('navigation', { name: /chapter navigation/i })).toHaveAttribute(
      'data-surface-theme',
      'dark',
    );

    const supportLink = screen.getByRole('link', { name: 'Support' });
    await user.click(supportLink);

    expect(supportLink).toHaveAttribute('aria-current', 'location');
    expect(screen.getByRole('navigation', { name: /chapter navigation/i })).toHaveAttribute(
      'data-surface-theme',
      'light',
    );
  });

  it('disconnects IntersectionObserver cleanly on unmount', () => {
    const { unmount } = renderWithChapterLandmarks();
    unmount();
    expect(disconnectMock).toHaveBeenCalledTimes(1);
  });
});
