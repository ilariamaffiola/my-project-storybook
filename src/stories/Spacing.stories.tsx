import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';


const meta: Meta = {
    title: 'Atoms/Spacing',
    parameters: {
        layout: 'centered',
    }, 
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

const SpaceCalc = ({value}: {value: string}) => {

    const spacing = React.useMemo(() => {
        const bodyStyle = window.getComputedStyle(document.body);
        return bodyStyle.getPropertyValue(value);
    }, [value]);
    return <span>{spacing}</span>
};

const Style: React.FC = () => {
    return <style>{`
        dl {
            font-size: 1rem;
            border: 1px solid #ccc;
            display: grid;
            max-width: calc(550rem / 16);
            grid-template-columns: 1fr 1fr 1fr;
            border-bottom: none;
            border-radius: 0.5rem;
        }
        dt {
            font-weight: bold;
            padding: var(--spacing-sm) var(--spacing-md);
            border-bottom: 1px solid #ccc;
        }

        dd {
            padding: var(--spacing-sm) var(--spacing-md);
            border-bottom: 1px solid #ccc;
            font-family: monospace;
            display: grid;  
            gap: 1ch;
            grid-template-columns: subgrid;
            grid-column: 2-4;
            align-items: center;
        }
        .info{
            background-color: var(--color-pink-8);
            height: 1ch;
            width: var(--story-spacing);
            display: block;
        }
        h1{
            text-align: center;
        }
        .container{
                display:flex;
                flex-direction: column;

        }
        .container-tab{
            display: flex;
            justify-content: center;
        }
        dl{
        width: 100%;
        }
        
    `
    }</style>;
};

export const Default: Story = {
  render: () => (
    <div className='container'>
      <Style />
      <h1>Spacing</h1>
      <p>Our spacing variables use a clamping mechanism to ensure that the spacing is scalable across different screen sizes. *This is done by using the `clamp()` CSS function. *The minimum viewport width is 400px and the maximum is 1200px.</p>
      <div className='container-tab'>
        <dl>
        {["zero", "xs", "sm", "md", "lg", "xl"].map(key => (
          <React.Fragment key={key}>
            <dd>{key}</dd>
            <dd>
                <span>
                    <SpaceCalc value={`--spacing-${key}`} />
                </span>
            </dd>
            <dd style={{'--story-spacing':`var(--spacing-${key})`}}>
                <span className='info' />
            </dd>
            
          </React.Fragment>
        ))}
      </dl>
      </div>
      
    </div>
  ),
};
