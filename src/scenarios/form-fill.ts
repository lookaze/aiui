import type { AgentMessage } from '../core/types'
import { registerScenario } from '../core/mock-agent'

const SURFACE_ID = 'form-fill-demo'

function formFillScenario(): AgentMessage[] {
  return [
    {
      type: 'createSurface',
      surfaceId: SURFACE_ID,
    },
    {
      type: 'updateDataModel',
      surfaceId: SURFACE_ID,
      path: '/form',
      value: {
        name: '',
        email: '',
        budget: 5000,
        startDate: '',
        priority: '',
        newsletter: false,
        satisfaction: 7,
        notes: '',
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
          children: ['header', 'card-main', 'card-prefs', 'actions'],
          gap: '1.25rem',
        },
        {
          id: 'header',
          component: 'Text',
          text: 'Project Intake Form',
          variant: 'h2',
        },
        {
          id: 'card-main',
          component: 'Card',
          children: ['main-fields'],
        },
        {
          id: 'main-fields',
          component: 'Column',
          children: ['row-name-email', 'row-budget-date'],
          gap: '1rem',
        },
        {
          id: 'row-name-email',
          component: 'Row',
          children: ['name-input', 'email-input'],
        },
        {
          id: 'name-input',
          component: 'TextInput',
          label: 'Full Name',
          placeholder: 'John Doe',
          bindPath: '/form/name',
          required: true,
        },
        {
          id: 'email-input',
          component: 'TextInput',
          label: 'Email',
          placeholder: 'john@example.com',
          bindPath: '/form/email',
          validationRegexp: '^[^@]+@[^@]+\\.[^@]+$',
        },
        {
          id: 'row-budget-date',
          component: 'Row',
          children: ['budget-input', 'date-input'],
        },
        {
          id: 'budget-input',
          component: 'CurrencyInput',
          label: 'Budget',
          currency: 'USD',
          bindPath: '/form/budget',
        },
        {
          id: 'date-input',
          component: 'DatePicker',
          label: 'Start Date',
          bindPath: '/form/startDate',
        },
        {
          id: 'card-prefs',
          component: 'Card',
          children: ['pref-fields'],
        },
        {
          id: 'pref-fields',
          component: 'Column',
          children: ['priority-select', 'satisfaction-slider', 'notes-area', 'newsletter-toggle'],
          gap: '1rem',
        },
        {
          id: 'priority-select',
          component: 'Select',
          label: 'Priority Level',
          display: 'chips',
          options: [
            { label: 'Low', value: 'low' },
            { label: 'Medium', value: 'medium' },
            { label: 'High', value: 'high' },
            { label: 'Critical', value: 'critical' },
          ],
          bindPath: '/form/priority',
        },
        {
          id: 'satisfaction-slider',
          component: 'RangeSlider',
          label: 'Expected Satisfaction',
          min: 1,
          max: 10,
          bindPath: '/form/satisfaction',
        },
        {
          id: 'notes-area',
          component: 'TextInput',
          label: 'Additional Notes',
          placeholder: 'Any special requirements...',
          multiline: true,
          bindPath: '/form/notes',
        },
        {
          id: 'newsletter-toggle',
          component: 'Toggle',
          label: 'Subscribe to project updates',
          bindPath: '/form/newsletter',
        },
        {
          id: 'actions',
          component: 'Row',
          children: ['submit-btn', 'cancel-btn'],
          justify: 'end',
        },
        {
          id: 'submit-btn',
          component: 'Button',
          label: 'Submit',
          variant: 'primary',
        },
        {
          id: 'cancel-btn',
          component: 'Button',
          label: 'Cancel',
          variant: 'ghost',
        },
      ],
    },
  ]
}

registerScenario('form', formFillScenario)
