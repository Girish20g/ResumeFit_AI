import type { Meta, StoryObj } from '@storybook/react';
import FormContainer from './index';
import Button from '../Button/index';
import FormInput from '../FormInput/index';
import { useState } from 'react';

const meta = {
  title: 'Auth/Components/FormContainer',
  component: FormContainer,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A container component that provides a consistent layout for authentication forms with header, body, and footer sections.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof FormContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LoginForm: Story = {
  args: {
    children: <></>,
    title: 'Welcome Back',
    subtitle: 'Sign in to your account',
    onSubmit: (e) => e.preventDefault(),
    footerText: (
      <p>
        Don't have an account? <a href="#signup">Sign up</a>
      </p>
    ),
  },
  render: (args) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log('Login form submitted', { email, password });
    };

    return (
      <FormContainer
        {...args}
        title="Welcome Back"
        subtitle="Sign in to your account"
        onSubmit={handleSubmit}
        footerText={
          <p>
            Don't have an account? <a href="#signup">Sign up</a>
          </p>
        }
      >
        <FormInput
          type="email"
          label="Email"
          placeholder="your.email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          name="email"
        />
        <FormInput
          type="password"
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          name="password"
        />
        <Button type="submit" fullWidth>
          Sign In
        </Button>
      </FormContainer>
    );
  },
};

export const RegisterForm: Story = {
  args: {
    children: <></>,
    title: 'Create Account',
    subtitle: 'Join us today',
    onSubmit: (e) => e.preventDefault(),
    footerText: (
      <p>
        Already have an account? <a href="#login">Sign in</a>
      </p>
    ),
  },
  render: (args) => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log('Register form submitted', { fullName, email, password });
    };

    return (
      <FormContainer
        {...args}
        title="Create Account"
        subtitle="Join us today"
        onSubmit={handleSubmit}
        footerText={
          <p>
            Already have an account? <a href="#login">Sign in</a>
          </p>
        }
      >
        <FormInput
          type="text"
          label="Full Name"
          placeholder="John Doe"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          name="fullname"
        />
        <FormInput
          type="email"
          label="Email"
          placeholder="your.email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          name="email"
        />
        <FormInput
          type="password"
          label="Password"
          placeholder="Create a strong password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          name="password"
        />
        <FormInput
          type="password"
          label="Confirm Password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          name="confirmPassword"
        />
        <Button type="submit" fullWidth>
          Create Account
        </Button>
      </FormContainer>
    );
  },
};

export const SimpleForm: Story = {
  args: {
    title: 'Simple Form',
    subtitle: 'A basic form example',
    onSubmit: (e) => {
      e.preventDefault();
      console.log('Form submitted');
    },
    children: (
      <>
        <p>Form body content goes here</p>
        <Button type="submit">Submit</Button>
      </>
    ),
  },
};
