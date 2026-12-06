
import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'

export const client = createClient({
    projectId: 'r6bvmwi8',
    dataset: 'production',
    apiVersion: '2026-01-01',
    useCdn: true,
})

const builder = createImageUrlBuilder(client)

export const urlFor = (source) => builder.image(source)
