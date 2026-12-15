import type { Field, GlobalConfig } from 'payload'

import { allow, allowField, anyone } from '@/access'
import { linkFields } from '@/fields'
import { revalidateGlobal } from '@/hooks'

import { EmailSettings } from './EmailSettings'

const linkGroup = (name: string, label?: string): Field => ({ name, label, type: 'group', fields: linkFields({ required: true }) })

const draftsGlobal = (slug: string, label: string, fields: Field[], capability: 'manageNavigation' | 'manageSettings'): GlobalConfig => ({
  slug,
  label,
  admin: { group: 'Website' },
  access: { read: anyone, update: allow(capability), readVersions: allow(capability) },
  versions: { drafts: { schedulePublish: true }, max: 25 },
  fields,
  hooks: { afterChange: [revalidateGlobal] },
})

export const Navigation = draftsGlobal(
  'navigation',
  'Navigation',
  [
    {
      name: 'items',
      type: 'array',
      maxRows: 10,
      fields: [
        ...linkFields({ required: true }),
        { name: 'description', type: 'text', localized: true, admin: { description: 'Shown in the mega-menu.' } },
        {
          name: 'children',
          type: 'array',
          fields: [...linkFields({ required: true }), { name: 'description', type: 'text', localized: true }],
        },
      ],
    },
    linkGroup('primaryCta', 'Header call to action'),
  ],
  'manageNavigation',
)

export const Footer = draftsGlobal(
  'footer',
  'Footer',
  [
    { name: 'statement', type: 'textarea', localized: true },
    {
      name: 'columns',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'heading', type: 'text', localized: true, required: true },
        { name: 'links', type: 'array', fields: linkFields({ required: true }) },
      ],
    },
    { name: 'legalLinks', type: 'array', fields: linkFields({ required: true }) },
  ],
  'manageNavigation',
)

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Administration' },
  access: { read: anyone, update: allow('manageSettings') },
  fields: [
    { name: 'siteName', type: 'text', required: true, defaultValue: 'BidecERP' },
    { name: 'tagline', type: 'text', localized: true },
    {
      name: 'arabicPublic',
      label: 'Publish the Arabic site',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Off: /ar/ pages are only visible in preview and the language switch is hidden. Turn on once Arabic translations are approved.' },
    },
    {
      name: 'logos',
      type: 'group',
      admin: { description: 'Official assets only. Never recolour or redraw the logo.' },
      fields: [
        { name: 'onDark', type: 'upload', relationTo: 'media', admin: { description: 'White logo for dark surfaces.' } },
        { name: 'onLight', type: 'upload', relationTo: 'media', admin: { description: 'Approved dark logo for light surfaces.' } },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', type: 'text', admin: { description: 'International format, e.g. +966 55 000 0000.' } },
        { name: 'whatsapp', type: 'text' },
        { name: 'address', type: 'textarea', localized: true },
        { name: 'mapUrl', type: 'text' },
        { name: 'confirmed', type: 'checkbox', defaultValue: false, admin: { description: 'Tick once the business confirms these details. Unconfirmed details are not used in structured data.' } },
      ],
    },
    { name: 'socials', type: 'array', fields: [{ name: 'platform', type: 'select', required: true, options: ['linkedin', 'x', 'facebook', 'instagram', 'youtube'] }, { name: 'url', type: 'text', required: true }] },
    {
      name: 'enquiries',
      access: { read: allowField('manageSettings') },
      type: 'group',
      fields: [
        { name: 'notifyEmails', type: 'array', fields: [{ name: 'email', type: 'email', required: true }] },
        { name: 'crmWebhookUrl', type: 'text', admin: { description: 'Optional HTTPS endpoint that receives new enquiries as JSON.' } },
      ],
    },
    {
      name: 'closingCta',
      label: 'Closing call to action',
      type: 'group',
      admin: { description: 'Shown at the end of service, platform, module, industry and case-study pages.' },
      fields: [
        { name: 'eyebrow', type: 'text', localized: true },
        { name: 'heading', type: 'text', localized: true },
        { name: 'body', type: 'textarea', localized: true },
        { name: 'link', type: 'group', fields: linkFields() },
      ],
    },
    {
      name: 'analytics',
      type: 'group',
      fields: [
        { name: 'ga4MeasurementId', type: 'text' },
        { name: 'plausibleDomain', type: 'text' },
      ],
    },
    {
      name: 'defaultSeo',
      type: 'group',
      fields: [
        { name: 'titleSuffix', type: 'text', defaultValue: ' | BidecERP' },
        { name: 'description', type: 'textarea', localized: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}

export const GLOBALS = [Navigation, Footer, SiteSettings, EmailSettings]
