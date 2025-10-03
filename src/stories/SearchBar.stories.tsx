import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchBar } from "../SearchBar/SearchBar";

const meta: Meta<typeof SearchBar> = {
    title:"Components/SearchBar",
    args:{
        placeholder: "Search",
        IconPosition: "right",
        icon: "Search",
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
    args: {
        placeholder:"Cerca...",
    },
};