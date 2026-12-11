import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || 'r6bvmwi8'
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'

export const client = createClient({
  projectId,
  dataset,
  apiVersion: '2026-01-01',
  useCdn: true,
  maxRetries: 1,
  timeout: 5000,
})

const builder = createImageUrlBuilder(client)

export const urlFor = (source) => builder.image(source)
