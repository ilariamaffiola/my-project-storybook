import React from 'react';
import type { Meta, StoryObj} from '@storybook/react-vite';


import type { ButtonHTMLAttributes } from 'react';

const meta: Meta = {
    title: "Atoms/Colors",
    tags:['autodocs'],
    parameters:{
        layout: 'centered',
    },
};
export default meta;

type Story = StoryObj<typeof meta>;

const ClickToCopy: React.FC<{ value: string } & ButtonHTMLAttributes<HTMLButtonElement>> = ({ value, children, ...attrs}) => {

    const [copied, setCopied] = React.useState(false);

    return(
            <button
            className="click-to-copy"
            {...attrs}
            style={{ 
                border: '2px solid transparent',
                 cursor: 'pointer',
                 width: '4rem',
                 height:'100%',
                 minHeight: '3rem',
                 position:'relative',
                 transition:'all 0.2s ease',
                  ...attrs.style
                 }}
            onClick={() => {
                navigator.clipboard.writeText(value);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
            }}
            aria-label={`Copy ${value}`}
            onKeyDown={(e) => {
                if(e.key === 'Enter' || e.key === ' '){
                    e.preventDefault();
                    navigator.clipboard.writeText(value);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                }
            }}
             >
                {children}
                <span style={
                    {
                        position:'absolute',
                        width:'1px',
                        height:'1px',
                        padding:0,
                        margin:'-1px',
                        overflow:'hidden',
                        clip: 'rect(0,0,0,0)',
                        whiteSpace: 'nowrap',
                        border:'0'

                    }}>
                    {value}
                </span>
                {copied && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--color-gray-15)',
                    color: 'var(--color-gray-0)',
                    padding: 'var(--spacing-xs) var(--spacing-sm)',
                    borderRadius: '0.25rem',
                    fontSize: 'var(--font-size-xs)',
                    marginTop: 'var(--spacing-xs)',
                    zIndex: 10,
                    whiteSpace: 'nowrap'
                }}>
                    Copiato!
                </div>
            )}
             </button>
    );
};

export const Primary: Story = {
    render: () => (
        <div>
            <style>
                {
                 `
        .container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(60px, 1fr));
            gap: var(--spacing-sm);
            height: auto;
            margin-bottom: var(--spacing-lg);
        }
        
        .info {
            padding: var(--spacing-md);
            border-radius: 0.25rem;
            cursor: pointer;
            color: var(--color-gray-15);
            border: 2px solid var(--color-gray-7);
            border-radius: 0.25rem;
            margin-bottom: var(--spacing-lg);
            background-color: var(--color-gray-1);
            transition: all 0.2s ease;
        }

        /* ACCESSIBILITY IMPROVEMENTS */
        .click-to-copy:hover {
            transform: scale(1.05);
            border-color: var(--color-gray-10) !important;
        }

        .click-to-copy:focus {
            outline: 3px solid var(--color-green-6);
            outline-offset: 2px;
            border-color: var(--color-green-6) !important;
        }

        .click-to-copy:active {
            transform: scale(0.98);
        }

        /* Migliora contrasto testo */
        h1, h2, h3, h4, h5, h6 {
            color: var(--color-gray-15);
        }

        /* Responsive improvements */
        @media (max-width: 768px) {
            .container {
                grid-template-columns: repeat(auto-fit, minmax(50px, 1fr));
                gap: var(--spacing-xs);
            }
        }

        @media (max-width: 480px) {
            .container {
                grid-template-columns: repeat(auto-fit, minmax(40px, 1fr));
            }
            
            .info {
                padding: var(--spacing-sm);
            }
        }
        `
                }
            </style>

            <h1>Colors</h1>
            <h2>Primitives</h2>
            <h3>Gray</h3>
            <div className="container">
                {Array.from({ length: 16 }).map((_, i) => (
                    <ClickToCopy
                     className="info" style={{ backgroundColor: `var(--color-gray-${i + 1})` }} 
                     key={i} 
                     value={`var(--color-gray-${i + 1})`} 
                    />
                ))}
            </div>
            <h3>Green</h3>
            <div className="container">
                {Array.from({ length: 15 }).map((_, i) => (
                    <ClickToCopy
                     className="info"
                     style={{ backgroundColor: `var(--color-green-${i + 1})` }} 
                     key={i}
                     value={`var(--color-green-${i + 1})`} 
                     />
                ))}
            </div>
            <h3>Red</h3>
            <div className="container">
                {Array.from({ length: 15 }).map((_, i) => (
                    <ClickToCopy
                     className="info" 
                     style={{ backgroundColor: `var(--color-red-${i + 1})` }} 
                     key={i}
                     value={`var(--color-red-${i + 1})`} 
                     />
                ))}
            </div>
            <h3>Violet</h3>
            <div className="container">
                {Array.from({ length: 10 }).map((_, i) => (
                    <ClickToCopy
                     className="info" 
                     style={{ backgroundColor: `var(--color-pink-${i + 1})` }} 
                     key={i}
                     value={`var(--color-pink-${i + 1})`} 
                     />
                ))}
            </div>
            <h2>Semantic</h2>
            <h3>Neutral</h3>
            <div className="info"
            style={{
                backgroundColor: 'var(--color-neutral-bcg)',
                color: 'var(--color-gray-15)',
                border: '2px solid var(--color-neutral-accent)'
            }}>
               Per questo box abbiamo usato: {" "}
            <ClickToCopy value="var(--color-neutral-bcg)">
                --color-neutral-bcg
            </ClickToCopy>
            <ClickToCopy value="var(--color-neutral-text)">
                --color-neutral-text
            </ClickToCopy>
            <ClickToCopy value="var(--color-neutral-accent)">
                --color-neutral-accent
            </ClickToCopy> 
            </div>
            <h3>Positive</h3>
            <div className="info"
            style={{
            backgroundColor: 'var(--color-positive-bcg)',
            color: 'var(--color-gray-15)',
            border: '2px solid var(--color-positive-accent)'
            }}>
               Per questo box abbiamo usato: {" "}
            <ClickToCopy value="var(--color-positive-bcg)">
                --color-positive-bcg
            </ClickToCopy>
            <ClickToCopy value="var(--color-positive-text)">
                --color-positive-text
            </ClickToCopy>
            <ClickToCopy value="var(--color-positive-accent)">
                --color-positive-accent
            </ClickToCopy> 
            </div>
            <h3>Negative</h3>
            <div className="info"
            style={{
                backgroundColor: 'var(--color-negative-bcg)',
                color: 'var(--color-gray-15)', 
                border: '2px solid var(--color-negative-accent)'
            }}>
               Per questo box abbiamo usato: {" "}
            <ClickToCopy value="var(--color-negative-bcg)">
                --color-negative-bcg
            </ClickToCopy>
            <ClickToCopy value="var(--color-negative-text)">
                --color-negative-text
            </ClickToCopy>
            <ClickToCopy value="var(--color-negative-accent)">
                --color-negative-accent
            </ClickToCopy> 
            </div>
        </div>
    )
}
