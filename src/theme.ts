import {
  Accordion,
  Button,
  createTheme,
  Drawer,
  Modal,
  Select,
  Textarea,
  TextInput,
  type MantineColorsTuple,
} from '@mantine/core'

const brand: MantineColorsTuple = [
  '#e8f6f4',
  '#d3ede9',
  '#a6dbd3',
  '#76c8bb',
  '#4fb8a8',
  '#38ad9c',
  '#2a9d8f',
  '#21887c',
  '#176b68',
  '#0f4f4c',
]

const coral: MantineColorsTuple = [
  '#fff1ed',
  '#ffe7e1',
  '#ffcfc3',
  '#ffb6a4',
  '#ffa48f',
  '#ff9b85',
  '#f5826a',
  '#d96a53',
  '#b85441',
  '#94402f',
]

const inputClassNames = {
  label: 'mb-1.5 text-sm font-semibold text-navy',
  input:
    'border-line bg-sand/60 text-navy transition-colors placeholder:text-muted/70 focus:border-brand-600 focus:bg-white data-[error]:border-red-400 data-[error]:bg-red-50/40',
  error: 'text-xs',
  required: 'text-coral',
}

export const theme = createTheme({
  primaryColor: 'brand',
  primaryShade: 6,
  colors: { brand, coral },
  black: '#213547',
  fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  headings: {
    fontFamily: "'Nunito Sans', 'Inter', ui-sans-serif, system-ui, sans-serif",
    fontWeight: '800',
  },
  defaultRadius: 'md',
  radius: {
    xs: '6px',
    sm: '10px',
    md: '14px',
    lg: '20px',
    xl: '28px',
  },
  cursorType: 'pointer',
  components: {
    Button: Button.extend({
      defaultProps: { radius: 'xl' },
      classNames: { root: 'font-semibold transition-all duration-200' },
    }),
    TextInput: TextInput.extend({
      defaultProps: { size: 'md', radius: 'md' },
      classNames: inputClassNames,
    }),
    Textarea: Textarea.extend({
      defaultProps: { size: 'md', radius: 'md' },
      classNames: inputClassNames,
    }),
    Select: Select.extend({
      defaultProps: { size: 'md', radius: 'md' },
      classNames: {
        ...inputClassNames,
        dropdown: 'rounded-2xl border-line shadow-card',
        option: 'rounded-lg text-sm',
      },
    }),
    Modal: Modal.extend({
      defaultProps: {
        radius: 'xl',
        centered: true,
        overlayProps: { backgroundOpacity: 0.45, blur: 4 },
        transitionProps: { transition: 'pop', duration: 220 },
      },
    }),
    Drawer: Drawer.extend({
      defaultProps: {
        overlayProps: { backgroundOpacity: 0.4, blur: 3 },
      },
    }),
    Accordion: Accordion.extend({
      defaultProps: { radius: 'lg' },
    }),
  },
})
