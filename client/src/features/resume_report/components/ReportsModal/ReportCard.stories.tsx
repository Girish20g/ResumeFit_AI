import type { Meta, StoryObj } from '@storybook/react';
import ReportCard from './ReportCard';

const meta = {
  title: 'Resume Report/Components/ReportCard',
  component: ReportCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Displays a resume report card with match score, title, and action buttons. Shows visual feedback with color-coded score indicators.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ReportCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const mockReport = {
  _id: '1',
  title: 'Resume Analysis Report',
  matchScore: 85,
  createdAt: new Date().toISOString(),
};

const mockReportGood = {
  _id: '2',
  title: 'Job Description Match',
  matchScore: 72,
  createdAt: new Date(Date.now() - 86400000).toISOString(),
};

const mockReportLow = {
  _id: '3',
  title: 'LinkedIn Profile Review',
  matchScore: 45,
  createdAt: new Date(Date.now() - 172800000).toISOString(),
};

export const ExcellentScore: Story = {
  args: {
    report: mockReport,
    onView: () => console.log('View report'),
    onDelete: () => console.log('Delete report'),
    isDeleting: false,
  },
};

export const GoodScore: Story = {
  args: {
    report: mockReportGood,
    onView: () => console.log('View report'),
    onDelete: () => console.log('Delete report'),
    isDeleting: false,
  },
};

export const LowScore: Story = {
  args: {
    report: mockReportLow,
    onView: () => console.log('View report'),
    onDelete: () => console.log('Delete report'),
    isDeleting: false,
  },
};

export const Deleting: Story = {
  args: {
    report: mockReport,
    onView: () => console.log('View report'),
    onDelete: () => console.log('Delete report'),
    isDeleting: true,
  },
};
