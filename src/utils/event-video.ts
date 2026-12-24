import { parseDocument, DomUtils, ElementType } from 'htmlparser2'
import { youtubeId } from './youtube.ts'

/**
 * The one approved event with an embedded player (the Ukrainian page keeps its own identical constants;
 * a test guards that the two stay equal). English pages reuse these values for the translated article.
 */
export const roundTableEvent = {
  id: 'rosiisko-ukrainska-viina-noetychnyi-vybir',
  videoUrl: 'https://www.youtube.com/watch?v=kkHb6059XpE',
} as const

/** Locate a semantic link, never its editable label or serialized Markdown HTML. */
export function splitEventVideoContent(html: string, videoUrl: string): [string, string] {
  // htmlparser2 is already used by sanitize-html. Both fragments still pass
  // through SafeContent; this helper neither renders nor trusts editor HTML.
  const blocks = parseDocument(html, { withStartIndices: true, withEndIndices: true }).children
  const markerIn = (block: (typeof blocks)[number]) =>
    DomUtils.findOne(node => node.name === 'a' && node.attribs.href === '#video-recording', [block], true)
  const markerBlock = blocks.find(block => markerIn(block))
  const id = youtubeId(videoUrl)
  const placement = markerBlock ?? blocks.find(block => DomUtils.findOne(
    node => node.name === 'a' && Boolean(id) && youtubeId(node.attribs.href ?? '') === id,
    [block], true,
  ))
  if (!placement || placement.startIndex === null || placement.endIndex === null) return [html, '']

  const marker = markerIn(placement)
  // Remove only a standalone editorial marker. Preserve an edited paragraph
  // that also contains author text, images or other links; insert after it.
  const markerOnly = marker && placement.type === ElementType.Tag && placement.name === 'p'
    && DomUtils.textContent(placement).trim() === DomUtils.textContent(marker).trim()
    && !DomUtils.findOne(node => !['p', 'a', 'strong', 'em', 's', 'code', 'br'].includes(node.name), [placement], true)
    && DomUtils.findAll(node => node.name === 'a', [placement]).length === 1
  const after = placement.endIndex + 1
  return [html.slice(0, markerOnly ? placement.startIndex : after), html.slice(after)]
}
