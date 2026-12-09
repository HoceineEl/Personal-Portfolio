export default defineEventHandler(async (event) => {
  const path = `/${getRouterParam(event, 'path') ?? ''}`.replace(/(\/index)?\.md$/, '') || '/'
  const collection = path.startsWith('/blog/') ? 'blog' : path.startsWith('/ar/projects/') ? 'projects_ar' : path.startsWith('/projects/') ? 'projects' : null

  let markdown: string | undefined
  if (path === '/') {
    markdown = llmsSummary(await queryCollection(event, 'blog').count())
  } else if (collection) {
    const doc = await queryCollection(event, collection).path(path).select('title', 'rawbody').first()
    markdown = doc && `# ${doc.title}\n\n${doc.rawbody.replace(/^---[\s\S]*?---\s*/, '')}`
  }
  if (!markdown) throw createError({ statusCode: 404 })

  setHeader(event, 'content-type', 'text/markdown; charset=utf-8')
  return markdown
})
