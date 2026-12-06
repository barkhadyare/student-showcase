
import { client } from '../lib/sanity'

const query = `*[_type == "project"] | order(_createdAt desc) {
  _id,
  title,
  "student": studentName,
  description,
  category,
  "tags": technologies,
  image,
  projectUrl
}`

export async function getProjects() {
    return await client.fetch(query)
}
