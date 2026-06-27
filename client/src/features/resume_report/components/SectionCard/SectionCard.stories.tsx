import type { Meta, StoryObj } from '@storybook/react';
import SectionCard from './index';

const meta = {
  title: 'Resume Report/Components/SectionCard',
  component: SectionCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A card component for displaying sections of resume report with optional title, subtitle, and icon. Useful for organizing content in a structured layout.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SectionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicCard: Story = {
  args: {
    title: 'Professional Summary',
    children: (
      <p>
        Experienced software developer with 5+ years of experience in full-stack development,
        specializing in React, TypeScript, and Node.js. Passionate about creating scalable and
        maintainable applications.
      </p>
    ),
  },
};

export const CardWithSubtitle: Story = {
  args: {
    title: 'Skills',
    subtitle: 'Technical competencies',
    children: (
      <div>
        <ul>
          <li>React & TypeScript</li>
          <li>Node.js & Express</li>
          <li>MongoDB & SQL</li>
          <li>AWS & Docker</li>
        </ul>
      </div>
    ),
  },
};

export const CardWithIcon: Story = {
  args: {
    title: 'Experience',
    subtitle: 'Work history',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 3h-3V2h-2v1H8"></path>
      </svg>
    ),
    children: (
      <div>
        <h3>Senior Frontend Developer</h3>
        <p>Company XYZ | 2020 - Present</p>
        <p>Led development of multiple React applications with TypeScript.</p>
      </div>
    ),
  },
};

export const CardWithComplexContent: Story = {
  args: {
    title: 'Education',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
      </svg>
    ),
    children: (
      <div>
        <div style={{ marginBottom: '1rem' }}>
          <h4>Bachelor of Science in Computer Science</h4>
          <p>University Name | 2018 - 2022</p>
          <p>GPA: 3.8/4.0</p>
        </div>
        <div>
          <h4>Relevant Certifications</h4>
          <ul>
            <li>AWS Solutions Architect Associate</li>
            <li>React Advanced Patterns</li>
          </ul>
        </div>
      </div>
    ),
  },
};

export const EmptyCard: Story = {
  args: {
    title: 'Custom Section',
    children: <p>Add your content here</p>,
  },
};

export const CardWithCustomClass: Story = {
  args: {
    title: 'Highlights',
    className: 'highlighted',
    children: (
      <ul>
        <li>Led team of 5 engineers</li>
        <li>Increased performance by 40%</li>
        <li>Mentored 3 junior developers</li>
      </ul>
    ),
  },
};
