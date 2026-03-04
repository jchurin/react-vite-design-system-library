import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './Textarea';

const meta = {
  title: 'UI/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    error: { control: 'boolean' },
    success: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Type your message here...',
  },
};

export const WithValue: Story = {
  args: {
    value: 'This is a text area with some content.',
    placeholder: 'Type your message here...',
  },
};

export const Error: Story = {
  args: {
    error: true,
    placeholder: 'Type your message here...',
    value: 'This text has an error',
  },
};

export const Success: Story = {
  args: {
    success: true,
    placeholder: 'Type your message here...',
    value: 'This text is valid',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: 'Type your message here...',
  },
};
