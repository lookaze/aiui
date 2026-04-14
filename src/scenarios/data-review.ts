import type { AgentMessage } from '../core/types'
import { registerScenario } from '../core/mock-agent'

const SURFACE_ID = 'data-review-demo'

function dataReviewScenario(): AgentMessage[] {
  return [
    {
      type: 'createSurface',
      surfaceId: SURFACE_ID,
    },
    {
      type: 'updateDataModel',
      surfaceId: SURFACE_ID,
      path: '/order',
      value: {
        id: 'ORD-2026-0472',
        status: 'Pending Review',
        customer: 'Acme Corp.',
        email: 'procurement@acme.com',
        date: '2026-04-12T14:30:00Z',
        subtotal: 12450.0,
        tax: 1120.5,
        total: 13570.5,
        priority: 'high',
        expedited: true,
        items: [
          { name: 'Widget Pro X', qty: 50, unit: 149.0 },
          { name: 'Connector Kit', qty: 200, unit: 12.25 },
          { name: 'Mounting Bracket', qty: 100, unit: 8.0 },
        ],
        progress: 65,
        approved: false,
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
          children: ['header-row', 'info-grid', 'financials-card', 'approval-card'],
          gap: '1.25rem',
        },
        {
          id: 'header-row',
          component: 'Row',
          children: ['title', 'status-badge'],
          justify: 'between',
          align: 'center',
        },
        {
          id: 'title',
          component: 'Text',
          text: { path: '/order/id' },
          variant: 'h2',
        },
        {
          id: 'status-badge',
          component: 'Selection',
          value: { path: '/order/priority' },
          options: [
            { label: 'Low', value: 'low' },
            { label: 'Medium', value: 'medium' },
            { label: 'High', value: 'high' },
          ],
        },
        {
          id: 'info-grid',
          component: 'Grid',
          columns: 3,
          children: ['customer-card', 'date-card', 'progress-card'],
        },
        {
          id: 'customer-card',
          component: 'Card',
          children: ['customer-col'],
        },
        {
          id: 'customer-col',
          component: 'Column',
          children: ['customer-label', 'customer-val', 'customer-email'],
          gap: '0.25rem',
        },
        {
          id: 'customer-label',
          component: 'Text',
          text: 'Customer',
          variant: 'overline',
        },
        {
          id: 'customer-val',
          component: 'Text',
          text: { path: '/order/customer' },
          variant: 'h4',
        },
        {
          id: 'customer-email',
          component: 'Text',
          text: { path: '/order/email' },
          variant: 'caption',
        },
        {
          id: 'date-card',
          component: 'Card',
          children: ['date-col'],
        },
        {
          id: 'date-col',
          component: 'Column',
          children: ['date-label', 'date-val'],
          gap: '0.25rem',
        },
        {
          id: 'date-label',
          component: 'Text',
          text: 'Order Date',
          variant: 'overline',
        },
        {
          id: 'date-val',
          component: 'Date',
          value: { path: '/order/date' },
          format: 'datetime',
        },
        {
          id: 'progress-card',
          component: 'Card',
          children: ['progress-col'],
        },
        {
          id: 'progress-col',
          component: 'Column',
          children: ['progress-label', 'progress-bar', 'expedited-val'],
          gap: '0.5rem',
        },
        {
          id: 'progress-label',
          component: 'Text',
          text: 'Fulfillment',
          variant: 'overline',
        },
        {
          id: 'progress-bar',
          component: 'Range',
          value: { path: '/order/progress' },
          label: 'Progress',
          max: 100,
        },
        {
          id: 'expedited-val',
          component: 'Boolean',
          value: { path: '/order/expedited' },
          trueLabel: 'Expedited',
          falseLabel: 'Standard',
        },
        {
          id: 'financials-card',
          component: 'Card',
          children: ['financials-col'],
        },
        {
          id: 'financials-col',
          component: 'Column',
          children: ['fin-label', 'fin-row'],
          gap: '0.75rem',
        },
        {
          id: 'fin-label',
          component: 'Text',
          text: 'Financials',
          variant: 'overline',
        },
        {
          id: 'fin-row',
          component: 'Row',
          children: ['subtotal-col', 'tax-col', 'total-col'],
          justify: 'around',
        },
        {
          id: 'subtotal-col',
          component: 'Column',
          children: ['sub-label', 'sub-val'],
          align: 'center',
          gap: '0.25rem',
        },
        {
          id: 'sub-label',
          component: 'Text',
          text: 'Subtotal',
          variant: 'caption',
        },
        {
          id: 'sub-val',
          component: 'Currency',
          value: { path: '/order/subtotal' },
        },
        {
          id: 'tax-col',
          component: 'Column',
          children: ['tax-label', 'tax-val'],
          align: 'center',
          gap: '0.25rem',
        },
        {
          id: 'tax-label',
          component: 'Text',
          text: 'Tax',
          variant: 'caption',
        },
        {
          id: 'tax-val',
          component: 'Currency',
          value: { path: '/order/tax' },
        },
        {
          id: 'total-col',
          component: 'Column',
          children: ['total-label', 'total-val'],
          align: 'center',
          gap: '0.25rem',
        },
        {
          id: 'total-label',
          component: 'Text',
          text: 'Total',
          variant: 'caption',
        },
        {
          id: 'total-val',
          component: 'Currency',
          value: { path: '/order/total' },
        },
        {
          id: 'approval-card',
          component: 'Card',
          children: ['approval-row'],
        },
        {
          id: 'approval-row',
          component: 'Row',
          children: ['approve-toggle', 'approve-actions'],
          justify: 'between',
          align: 'center',
        },
        {
          id: 'approve-toggle',
          component: 'Checkbox',
          label: 'I have reviewed and approve this order',
          bindPath: '/order/approved',
        },
        {
          id: 'approve-actions',
          component: 'Row',
          children: ['reject-btn', 'confirm-btn'],
        },
        {
          id: 'reject-btn',
          component: 'Button',
          label: 'Reject',
          variant: 'danger',
        },
        {
          id: 'confirm-btn',
          component: 'Button',
          label: 'Approve',
          variant: 'primary',
        },
      ],
    },
  ]
}

registerScenario('review', dataReviewScenario)
registerScenario('data', dataReviewScenario)
