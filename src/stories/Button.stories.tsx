import type { ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../components/Button";

type StoryProps = ComponentProps<typeof Button>;

const meta: Meta<StoryProps> = {
  component: Button,
  argTypes: {
    variant: {
      options: ['primary', 'secondary'],
      control: {
        type: 'select'
      }
    },
    size: {
      options: ['sm', 'md', 'lg'],
      control: {
        type: 'select'
      }
    },
    appearance: {
      options: ['contained', 'outlined'],
      control: {
        type: 'select'
      }
    },
    icon: {
      options: ['delete', 'add', 'edit'],
      control: {
        type: 'select'
      }
    }
  }
};

export default meta;

type Story = StoryObj<StoryProps>;

export const Primary: Story = {
  args: {
    children: "Button",
    icon: 'delete',
    appearance: 'contained',
    variant: "primary",
    size: "md",
  },
  render: ({children, ...args}) => {
    return <Button {...args}>{children}</Button>;
  },
};
