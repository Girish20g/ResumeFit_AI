import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import FormInput from './index';

const meta = {
  title: 'Auth/Components/FormInput',
  component: FormInput,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A reusable form input component with support for email, password, and text types. Includes password visibility toggle, error validation, and accessibility features.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['email', 'password', 'text'],
      description: 'Input type that determines the input behavior',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the input field',
    },
    error: {
      control: 'text',
      description: 'Error message to display below the input',
    },
  },
} satisfies Meta<typeof FormInput>;

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper component to manage state
function FormInputWrapper(args: any) {
  const [value, setValue] = useState('');
  return <FormInput {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
}

export const EmailInput: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return (
      <FormInput
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type="email"
        label="Email Address"
        placeholder="Enter your email"
        name="email"
      />
    );
  },
};

export const PasswordInput: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return (
      <FormInput
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type="password"
        label="Password"
        placeholder="Enter your password"
        name="password"
      />
    );
  },
};

export const TextInput: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return (
      <FormInput
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type="text"
        label="Full Name"
        placeholder="Enter your full name"
        name="fullname"
      />
    );
  },
};

export const WithError: Story = {
  render: (args) => {
    const [value, setValue] = useState('invalid-email');
    return (
      <FormInput
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type="email"
        label="Email Address"
        placeholder="Enter your email"
        name="email"
        error="Please enter a valid email address"
      />
    );
  },
};

export const Disabled: Story = {
  render: (args) => {
    const [value, setValue] = useState('pre-filled');
    return (
      <FormInput
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type="text"
        label="Disabled Field"
        placeholder="This field is disabled"
        name="disabled"
        disabled={true}
      />
    );
  },
};

export const PasswordWithToggle: Story = {
  render: (args) => {
    const [value, setValue] = useState('securePassword123');
    return (
      <FormInput
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type="password"
        label="Confirm Password"
        placeholder="Re-enter your password"
        name="confirmPassword"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Password field with visibility toggle. Click the eye icon to show/hide password.',
      },
    },
  },
};
