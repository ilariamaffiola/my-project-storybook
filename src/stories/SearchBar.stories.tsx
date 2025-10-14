import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchBar } from "../SearchBar/SearchBar";

const meta: Meta<typeof SearchBar> = {
    title:"Components/SearchBar",
    tags: ["autodocs"],
    args:{
        placeholder: "Search",
        IconPosition: "right",
        icon: "Search",
    },
    argTypes: {
        IconPosition: {
            control: { type: "radio" },
            options: ["left", "right"],
        },
        icon: {
            control: { control: "text"}
        },
        disabled: { control: "boolean"},
    },
    parameters: {
        layout: "centered",
    },
    component: SearchBar,    
}

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <SearchBar
      {...args}
      onSearch={(value) => alert(`Hai cercato: ${value}`)}
    />
  ),
};

export const WithLeftIcon: Story = {
  args: {
    IconPosition: "left",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const WithInitialValue: Story = {
  args: {
    value: "Test iniziale",
  },
};