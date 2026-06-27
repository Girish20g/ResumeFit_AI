import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import FileUpload from './index';

const meta = {
  title: 'Resume Report/Components/FileUpload',
  component: FileUpload,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'File upload component with drag-and-drop support. Accepts PDF files for resume processing. Includes validation and error handling.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'Disables the file upload functionality',
    },
    error: {
      control: 'text',
      description: 'Error message to display',
    },
  },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

function FileUploadWrapper(args: any) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (file: File | null) => {
    setSelectedFile(file);
    console.log('File selected:', file?.name);
  };

  return (
    <FileUpload
      {...args}
      selectedFile={selectedFile}
      onFileChange={handleFileChange}
    />
  );
}

export const Default: Story = {
  args: {
    label: 'Upload Resume',
    name: 'resume',
    onFileChange: () => undefined,
    hint: 'Supported formats: PDF, DOC, DOCX',
  },
  render: (args) => <FileUploadWrapper {...args} label="Upload Resume" name="resume" hint="Supported formats: PDF, DOC, DOCX" />,
};

export const WithError: Story = {
  args: {
    label: 'Upload Resume',
    name: 'resume',
    onFileChange: () => undefined,
    error: 'Invalid file format. Please upload a PDF file.',
    hint: 'Only PDF files are supported',
  },
  render: (args) => (
    <FileUploadWrapper
      {...args}
      label="Upload Resume"
      name="resume"
      error="Invalid file format. Please upload a PDF file."
      hint="Only PDF files are supported"
    />
  ),
};

export const Disabled: Story = {
  args: {
    label: 'Upload Resume',
    name: 'resume',
    onFileChange: () => undefined,
    disabled: true,
    hint: 'File upload is currently disabled',
  },
  render: (args) => (
    <FileUploadWrapper
      {...args}
      label="Upload Resume"
      name="resume"
      disabled={true}
      hint="File upload is currently disabled"
    />
  ),
};

export const WithFileSelected: Story = {
  args: {
    label: 'Upload Resume',
    name: 'resume',
    onFileChange: () => undefined,
    hint: 'Click to replace the file or drag a new one',
  },
  render: (args) => {
    const [selectedFile, setSelectedFile] = useState<File | null>(
      new File(['pdf content'], 'my-resume.pdf', { type: 'application/pdf' })
    );

    return (
      <FileUpload
        {...args}
        label="Upload Resume"
        name="resume"
        selectedFile={selectedFile}
        onFileChange={(file) => setSelectedFile(file)}
        hint="Click to replace the file or drag a new one"
      />
    );
  },
};
