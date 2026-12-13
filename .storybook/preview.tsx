import a11y from '@storybook/addon-a11y'
import { definePreview } from '@storybook/react-vite'
import '../src/styles/tokens.css'
import '../src/styles/global.css'

const preview = definePreview({
  addons: [a11y()],
  parameters: {
    a11y: { test: 'error' },
    layout: 'fullscreen',
    options: {
      storySort: {
        order: ['Foundations', ['Colors', ['Semantic', 'Primitives'], 'Typography', 'Spacing', 'Border Radius', 'Borders', 'Shadows'], 'UI'],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
})

export default preview
