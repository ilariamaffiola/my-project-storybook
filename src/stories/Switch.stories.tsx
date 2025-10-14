import { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "../Switch/Switch";

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultSwitch: Story = {
  render: (args) => {
    const [checked, setChecked] = useState<boolean>(!!args.checked);

    useEffect(() => {
      setChecked(!!args.checked);
    }, [args.checked]);
    return <Switch {...args} checked={checked} onChange={setChecked} />;
  },
  args: {
    variant: "default",
    disabled: false,
    checked: false,
  },
  argTypes: {
    variant: {
      control: "radio",
      options: ["default", "primary", "danger", "custom"],
    },
    disabled: {
      control: "boolean",
    },
  },
};

const variants: Array<"default" | "primary" | "danger" | "custom"> = ["default", "primary", "danger", "custom"];

export const AllSwitches: Story = {
  render: () => {
    const [states, setStates] = useState(variants.map(() => false));

    const toggleSwitch = (index: number) => {
      const newStates = [...states];
      newStates[index] = !newStates[index];
      setStates(newStates);
    };

    return (
      <div style={{ display: "flex", gap: "24px" }}>
        {variants.map((variant, index) => (
          <div key={variant} style={{ textAlign: "center" }}>
            <Switch
              ariaLabel={variant}
              variant={variant}
              checked={states[index]}
              onChange={() => toggleSwitch(index)}
            />
            <div style={{ marginTop: "8px", fontSize: "12px" }}>{variant}</div>
          </div>
        ))}
      </div>
    );
  },
};

export const Disabled: Story = {
  render: () => (
    <Switch variant="default" checked={false} disabled onChange={() => {}} />
  ),
};



