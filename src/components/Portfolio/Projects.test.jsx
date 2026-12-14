import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import Projects from './Projects';

describe('Projects case study', () => {
  afterEach(cleanup);

  const sampleProjects = [
    {
      id: 'proj38',
      title: 'Dealaja Flutter - Deal Platform',
      category: 'mobile',
      description: 'End-to-end Flutter mobile app for Dealaja.',
      image: '/projects/dealaja-flutter.png',
      link: 'https://play.google.com/store/apps/details?id=com.dealaja.prod',
      learningProject: false,
      technologies: ['Flutter', 'Dart', 'BLoC'],
      caseStudy: {
        badge: 'Featured Case Study',
        role: 'End-to-End Mobile Engineer',
        summary: 'Largest freelance mobile project released on Apple App Store and Google Play.',
        scope: ['End-to-end Flutter architecture', 'Store release on iOS and Android'],
        storeLinks: [
          { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.dealaja.prod' },
          { label: 'Apple App Store', url: 'https://apps.apple.com/pl/app/dealaja/id6744938650' },
        ],
        screenshots: [
          '/projects/dealaja-flutter.png',
          '/projects/dealaja-flutter-2.png',
        ],
      },
    },
  ];

  it('renders the featured case study spotlight with scope and store links', () => {
    render(<Projects projects={sampleProjects} />);

    expect(screen.getByText('Featured Case Study')).toBeTruthy();
    expect(screen.getByText('End-to-End Mobile Engineer')).toBeTruthy();
    expect(screen.getByText('End-to-end Flutter architecture')).toBeTruthy();
    expect(screen.getByRole('link', { name: /Google Play/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Apple App Store/i })).toBeTruthy();
    expect(screen.getByAltText('Dealaja Flutter - Deal Platform screenshot 1')).toBeTruthy();
    expect(screen.getByAltText('Dealaja Flutter - Deal Platform screenshot 2')).toBeTruthy();
  });

  it('opens and closes the case study modal from the project card', () => {
    render(<Projects projects={sampleProjects} />);

    const openBtn = screen.getByRole('button', { name: /Read Case Study/i });
    fireEvent.click(openBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeTruthy();

    const closeBtn = screen.getByRole('button', { name: /Close case study/i });
    fireEvent.click(closeBtn);

    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
