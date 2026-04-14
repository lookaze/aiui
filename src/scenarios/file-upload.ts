import type { AgentMessage } from '../core/types'
import { registerScenario } from '../core/mock-agent'

const SURFACE_ID = 'file-upload-demo'

function fileUploadScenario(): AgentMessage[] {
  return [
    {
      type: 'createSurface',
      surfaceId: SURFACE_ID,
    },
    {
      type: 'updateDataModel',
      surfaceId: SURFACE_ID,
      path: '/upload',
      value: {
        description: '',
        category: '',
        public: false,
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
          children: ['header', 'upload-card', 'meta-card', 'preview-section', 'actions'],
          gap: '1.25rem',
        },
        {
          id: 'header',
          component: 'Text',
          text: 'Upload & Analyze Files',
          variant: 'h2',
        },
        {
          id: 'upload-card',
          component: 'Card',
          children: ['upload-col'],
        },
        {
          id: 'upload-col',
          component: 'Column',
          children: ['upload-label', 'file-input'],
          gap: '0.75rem',
        },
        {
          id: 'upload-label',
          component: 'Text',
          text: 'Drop your files below to get started',
          variant: 'body',
        },
        {
          id: 'file-input',
          component: 'FileUpload',
          label: 'Documents',
          accept: '.pdf,.csv,.xlsx,.png,.jpg,.mp4,.mp3',
          multiple: true,
        },
        {
          id: 'meta-card',
          component: 'Card',
          children: ['meta-col'],
        },
        {
          id: 'meta-col',
          component: 'Column',
          children: ['desc-input', 'cat-select', 'public-toggle'],
          gap: '1rem',
        },
        {
          id: 'desc-input',
          component: 'TextInput',
          label: 'Description',
          placeholder: 'What are these files about?',
          multiline: true,
          bindPath: '/upload/description',
        },
        {
          id: 'cat-select',
          component: 'Select',
          label: 'Category',
          display: 'dropdown',
          options: [
            { label: 'Reports', value: 'reports' },
            { label: 'Invoices', value: 'invoices' },
            { label: 'Media', value: 'media' },
            { label: 'Other', value: 'other' },
          ],
          bindPath: '/upload/category',
        },
        {
          id: 'public-toggle',
          component: 'Toggle',
          label: 'Make publicly accessible',
          bindPath: '/upload/public',
        },
        {
          id: 'preview-section',
          component: 'Column',
          children: ['preview-label', 'preview-grid'],
          gap: '0.5rem',
        },
        {
          id: 'preview-label',
          component: 'Text',
          text: 'File Previews',
          variant: 'overline',
        },
        {
          id: 'preview-grid',
          component: 'Grid',
          columns: 2,
          children: ['sample-file-1', 'sample-file-2', 'sample-file-3'],
        },
        {
          id: 'sample-file-1',
          component: 'FilePreview',
          name: 'Q1-Report.pdf',
          mimeType: 'application/pdf',
          size: 2456000,
        },
        {
          id: 'sample-file-2',
          component: 'FilePreview',
          name: 'hero-banner.png',
          mimeType: 'image/png',
          size: 890000,
        },
        {
          id: 'sample-file-3',
          component: 'FilePreview',
          name: 'sales-data.xlsx',
          mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          size: 156000,
        },
        {
          id: 'actions',
          component: 'Row',
          children: ['upload-btn'],
          justify: 'end',
        },
        {
          id: 'upload-btn',
          component: 'Button',
          label: 'Upload & Analyze',
          variant: 'primary',
        },
      ],
    },
  ]
}

registerScenario('file', fileUploadScenario)
registerScenario('upload', fileUploadScenario)
