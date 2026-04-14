import type { AgentMessage } from '../core/types'
import { registerScenario } from '../core/mock-agent'

const SURFACE_ID = 'gallery'

function galleryScenario(): AgentMessage[] {
  return [
    {
      type: 'createSurface',
      surfaceId: SURFACE_ID,
    },
    {
      type: 'updateDataModel',
      surfaceId: SURFACE_ID,
      path: '/demo',
      value: {
        textShort: 'Hello world',
        textLong: 'This is a longer piece of text to demonstrate the multiline textarea component with several sentences of content.',
        number: 42,
        currency: 1299.99,
        date: '2026-04-14T10:30:00Z',
        range: 65,
        selectedSingle: 'vue',
        selectedMulti: ['tailwind', 'vite'],
        boolTrue: true,
        boolFalse: false,
        sliderVal: 7,
        toggleVal: true,
        checkVal: false,
        inputText: '',
        inputNum: 0,
        inputCurrency: 0,
        inputDate: '',
      },
    },
    {
      type: 'updateComponents',
      surfaceId: SURFACE_ID,
      root: 'root',
      components: [
        {
          id: 'root',
          component: 'Column',
          children: ['title', 'subtitle', 'display-section', 'input-section', 'layout-section'],
          gap: '2rem',
        },
        {
          id: 'title',
          component: 'Text',
          text: 'Component Gallery',
          variant: 'h1',
        },
        {
          id: 'subtitle',
          component: 'Text',
          text: 'All registered AIUI components with live data binding.',
          variant: 'caption',
        },

        // ── Display Components ──────────────────────
        {
          id: 'display-section',
          component: 'Column',
          children: ['display-heading', 'display-grid'],
          gap: '1rem',
        },
        {
          id: 'display-heading',
          component: 'Text',
          text: 'Display Components',
          variant: 'h3',
        },
        {
          id: 'display-grid',
          component: 'Grid',
          columns: 2,
          children: [
            'card-text', 'card-number', 'card-currency', 'card-date',
            'card-range', 'card-bool', 'card-selection', 'card-file',
          ],
        },

        // Text
        {
          id: 'card-text',
          component: 'Card',
          children: ['card-text-inner'],
        },
        {
          id: 'card-text-inner',
          component: 'Column',
          children: ['text-label', 'text-h1', 'text-body', 'text-caption'],
          gap: '0.5rem',
        },
        { id: 'text-label', component: 'Text', text: 'Text', variant: 'overline' },
        { id: 'text-h1', component: 'Text', text: 'Heading', variant: 'h2' },
        { id: 'text-body', component: 'Text', text: { path: '/demo/textShort' }, variant: 'body' },
        { id: 'text-caption', component: 'Text', text: 'A caption label', variant: 'caption' },

        // Number
        {
          id: 'card-number',
          component: 'Card',
          children: ['card-number-inner'],
        },
        {
          id: 'card-number-inner',
          component: 'Column',
          children: ['num-label', 'num-val'],
          gap: '0.5rem',
        },
        { id: 'num-label', component: 'Text', text: 'Number', variant: 'overline' },
        { id: 'num-val', component: 'Number', value: { path: '/demo/number' }, precision: 0 },

        // Currency
        {
          id: 'card-currency',
          component: 'Card',
          children: ['card-currency-inner'],
        },
        {
          id: 'card-currency-inner',
          component: 'Column',
          children: ['cur-label', 'cur-val'],
          gap: '0.5rem',
        },
        { id: 'cur-label', component: 'Text', text: 'Currency', variant: 'overline' },
        { id: 'cur-val', component: 'Currency', value: { path: '/demo/currency' }, currency: 'USD' },

        // Date
        {
          id: 'card-date',
          component: 'Card',
          children: ['card-date-inner'],
        },
        {
          id: 'card-date-inner',
          component: 'Column',
          children: ['date-label', 'date-val', 'date-rel'],
          gap: '0.5rem',
        },
        { id: 'date-label', component: 'Text', text: 'Date', variant: 'overline' },
        { id: 'date-val', component: 'Date', value: { path: '/demo/date' }, format: 'datetime' },
        { id: 'date-rel', component: 'Date', value: { path: '/demo/date' }, format: 'relative' },

        // Range
        {
          id: 'card-range',
          component: 'Card',
          children: ['card-range-inner'],
        },
        {
          id: 'card-range-inner',
          component: 'Column',
          children: ['range-label', 'range-bar'],
          gap: '0.5rem',
        },
        { id: 'range-label', component: 'Text', text: 'Range / Progress', variant: 'overline' },
        { id: 'range-bar', component: 'Range', value: { path: '/demo/range' }, label: 'Completion', max: 100 },

        // Boolean
        {
          id: 'card-bool',
          component: 'Card',
          children: ['card-bool-inner'],
        },
        {
          id: 'card-bool-inner',
          component: 'Column',
          children: ['bool-label', 'bool-t', 'bool-f'],
          gap: '0.5rem',
        },
        { id: 'bool-label', component: 'Text', text: 'Boolean', variant: 'overline' },
        { id: 'bool-t', component: 'Boolean', value: { path: '/demo/boolTrue' }, trueLabel: 'Active' },
        { id: 'bool-f', component: 'Boolean', value: { path: '/demo/boolFalse' }, falseLabel: 'Inactive' },

        // Selection
        {
          id: 'card-selection',
          component: 'Card',
          children: ['card-selection-inner'],
        },
        {
          id: 'card-selection-inner',
          component: 'Column',
          children: ['sel-label', 'sel-val'],
          gap: '0.5rem',
        },
        { id: 'sel-label', component: 'Text', text: 'Selection (display)', variant: 'overline' },
        {
          id: 'sel-val', component: 'Selection',
          value: { path: '/demo/selectedMulti' },
          options: [
            { label: 'Vue', value: 'vue' },
            { label: 'Tailwind', value: 'tailwind' },
            { label: 'Vite', value: 'vite' },
            { label: 'Pinia', value: 'pinia' },
          ],
        },

        // File preview
        {
          id: 'card-file',
          component: 'Card',
          children: ['card-file-inner'],
        },
        {
          id: 'card-file-inner',
          component: 'Column',
          children: ['file-label', 'file-preview'],
          gap: '0.5rem',
        },
        { id: 'file-label', component: 'Text', text: 'File Preview', variant: 'overline' },
        { id: 'file-preview', component: 'FilePreview', name: 'report.pdf', mimeType: 'application/pdf', size: 1540000 },

        // ── Input Components ──────────────────────
        {
          id: 'input-section',
          component: 'Column',
          children: ['input-heading', 'input-grid'],
          gap: '1rem',
        },
        {
          id: 'input-heading',
          component: 'Text',
          text: 'Input Components',
          variant: 'h3',
        },
        {
          id: 'input-grid',
          component: 'Grid',
          columns: 2,
          children: [
            'card-text-input', 'card-num-input', 'card-cur-input', 'card-date-input',
            'card-slider', 'card-select', 'card-toggle-cb', 'card-file-upload',
          ],
        },

        // TextInput
        { id: 'card-text-input', component: 'Card', children: ['card-text-input-inner'] },
        {
          id: 'card-text-input-inner', component: 'Column',
          children: ['ti-label', 'ti-short', 'ti-long'],
          gap: '0.75rem',
        },
        { id: 'ti-label', component: 'Text', text: 'Text Input', variant: 'overline' },
        { id: 'ti-short', component: 'TextInput', label: 'Short text', placeholder: 'Type here...', bindPath: '/demo/inputText' },
        { id: 'ti-long', component: 'TextInput', label: 'Long text', placeholder: 'Write more...', multiline: true, bindPath: '/demo/textLong' },

        // NumberInput
        { id: 'card-num-input', component: 'Card', children: ['card-num-input-inner'] },
        {
          id: 'card-num-input-inner', component: 'Column',
          children: ['ni-label', 'ni-field'],
          gap: '0.75rem',
        },
        { id: 'ni-label', component: 'Text', text: 'Number Input', variant: 'overline' },
        { id: 'ni-field', component: 'NumberInput', label: 'Quantity', min: 0, max: 100, step: 1, bindPath: '/demo/inputNum' },

        // CurrencyInput
        { id: 'card-cur-input', component: 'Card', children: ['card-cur-input-inner'] },
        {
          id: 'card-cur-input-inner', component: 'Column',
          children: ['ci-label', 'ci-field'],
          gap: '0.75rem',
        },
        { id: 'ci-label', component: 'Text', text: 'Currency Input', variant: 'overline' },
        { id: 'ci-field', component: 'CurrencyInput', label: 'Amount', currency: 'EUR', bindPath: '/demo/inputCurrency' },

        // DatePicker
        { id: 'card-date-input', component: 'Card', children: ['card-date-input-inner'] },
        {
          id: 'card-date-input-inner', component: 'Column',
          children: ['di-label', 'di-field'],
          gap: '0.75rem',
        },
        { id: 'di-label', component: 'Text', text: 'Date Picker', variant: 'overline' },
        { id: 'di-field', component: 'DatePicker', label: 'Select date', bindPath: '/demo/inputDate' },

        // RangeSlider
        { id: 'card-slider', component: 'Card', children: ['card-slider-inner'] },
        {
          id: 'card-slider-inner', component: 'Column',
          children: ['sl-label', 'sl-field'],
          gap: '0.75rem',
        },
        { id: 'sl-label', component: 'Text', text: 'Range Slider', variant: 'overline' },
        { id: 'sl-field', component: 'RangeSlider', label: 'Satisfaction', min: 1, max: 10, bindPath: '/demo/sliderVal' },

        // Select (chips, radio, dropdown)
        { id: 'card-select', component: 'Card', children: ['card-select-inner'] },
        {
          id: 'card-select-inner', component: 'Column',
          children: ['sel-input-label', 'sel-chips', 'sel-radio', 'sel-dropdown'],
          gap: '1rem',
        },
        { id: 'sel-input-label', component: 'Text', text: 'Selection Input', variant: 'overline' },
        {
          id: 'sel-chips', component: 'Select', label: 'Chips (multi)', display: 'chips', multiple: true,
          options: [
            { label: 'Vue', value: 'vue' },
            { label: 'Tailwind', value: 'tailwind' },
            { label: 'Vite', value: 'vite' },
          ],
          bindPath: '/demo/selectedMulti',
        },
        {
          id: 'sel-radio', component: 'Select', label: 'Radio (single)', display: 'radio',
          options: [
            { label: 'Option A', value: 'a' },
            { label: 'Option B', value: 'b' },
            { label: 'Option C', value: 'c' },
          ],
          bindPath: '/demo/selectedSingle',
        },
        {
          id: 'sel-dropdown', component: 'Select', label: 'Dropdown', display: 'dropdown',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
          ],
        },

        // Toggle & Checkbox
        { id: 'card-toggle-cb', component: 'Card', children: ['card-toggle-cb-inner'] },
        {
          id: 'card-toggle-cb-inner', component: 'Column',
          children: ['tc-label', 'tc-toggle', 'tc-check'],
          gap: '0.75rem',
        },
        { id: 'tc-label', component: 'Text', text: 'Toggle & Checkbox', variant: 'overline' },
        { id: 'tc-toggle', component: 'Toggle', label: 'Enable feature', bindPath: '/demo/toggleVal' },
        { id: 'tc-check', component: 'Checkbox', label: 'Accept terms', bindPath: '/demo/checkVal' },

        // FileUpload
        { id: 'card-file-upload', component: 'Card', children: ['card-file-upload-inner'] },
        {
          id: 'card-file-upload-inner', component: 'Column',
          children: ['fu-label', 'fu-field'],
          gap: '0.75rem',
        },
        { id: 'fu-label', component: 'Text', text: 'File Upload', variant: 'overline' },
        { id: 'fu-field', component: 'FileUpload', label: 'Attachments', accept: '.pdf,.png,.jpg', multiple: true },

        // ── Layout demo ──────────────────────
        {
          id: 'layout-section',
          component: 'Column',
          children: ['layout-heading', 'layout-row-demo', 'layout-btn-row'],
          gap: '1rem',
        },
        {
          id: 'layout-heading',
          component: 'Text',
          text: 'Layout & Buttons',
          variant: 'h3',
        },
        {
          id: 'layout-row-demo',
          component: 'Row',
          children: ['btn-primary', 'btn-secondary', 'btn-ghost', 'btn-danger'],
          gap: '0.5rem',
        },
        { id: 'btn-primary', component: 'Button', label: 'Primary', variant: 'primary' },
        { id: 'btn-secondary', component: 'Button', label: 'Secondary', variant: 'secondary' },
        { id: 'btn-ghost', component: 'Button', label: 'Ghost', variant: 'ghost' },
        { id: 'btn-danger', component: 'Button', label: 'Danger', variant: 'danger' },
        {
          id: 'layout-btn-row',
          component: 'Row',
          children: ['btn-sm', 'btn-md', 'btn-lg'],
          align: 'center',
          gap: '0.5rem',
        },
        { id: 'btn-sm', component: 'Button', label: 'Small', size: 'sm' },
        { id: 'btn-md', component: 'Button', label: 'Medium', size: 'md' },
        { id: 'btn-lg', component: 'Button', label: 'Large', size: 'lg' },
      ],
    },
  ]
}

registerScenario('gallery', galleryScenario)
