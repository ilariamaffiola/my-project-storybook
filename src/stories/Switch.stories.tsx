import { useState } from "react";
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
    const [checked, setChecked] = useState(false);
    return <Switch {...args} checked={checked} onChange={setChecked} />;
  },
  args: {
    variant: "default",
  },
};

const variants: Array<"default" | "red" | "pink"> = ["default", "red", "pink"];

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


