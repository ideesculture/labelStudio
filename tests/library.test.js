import { describe, it, expect } from 'vitest'
import { readTemplateFile } from '../src/lib/library.js'

const jsonFile = (content, name = 'template.json', type = 'application/json') => new File([content], name, { type })
const template = {
  schemaVersion: 2,
  name: 'Box',
  label: { width: 70, height: 37 },
  elements: [{ type: 'text', source: 'free', text: 'A' }],
}

describe('lib/library readTemplateFile', () => {
  it('reads a template exported by the editor', async () => {
    const tpl = await readTemplateFile(jsonFile(JSON.stringify(template)))
    expect(tpl.name).toBe('Box')
    expect(tpl.id).toBeNull()
    expect(tpl.scope).toBe('file')
    expect(tpl.elements).toHaveLength(1)
  })

  it('accepts a .json name whatever the type given by the browser', async () => {
    const tpl = await readTemplateFile(jsonFile(JSON.stringify(template), 'box.JSON', ''))
    expect(tpl.label.width).toBe(70)
  })

  it('refuses a missing file', async () => {
    await expect(readTemplateFile(null)).rejects.toThrow('No file.')
  })

  it('refuses a file that is not JSON', async () => {
    await expect(readTemplateFile(jsonFile('x', 'photo.jpg', 'image/jpeg'))).rejects.toThrow('is not a JSON file')
  })

  it('refuses a file over 5 MB without reading it', async () => {
    const big = {
      name: 'big.json',
      type: 'application/json',
      size: 6 * 1024 * 1024,
      text: () => {
        throw new Error('read')
      },
    }
    await expect(readTemplateFile(big)).rejects.toThrow('File too large')
  })

  it('refuses invalid JSON', async () => {
    await expect(readTemplateFile(jsonFile('{ not json'))).rejects.toThrow('not valid JSON')
  })

  it('refuses JSON that is not a label template', async () => {
    await expect(readTemplateFile(jsonFile(JSON.stringify({ label: { width: '70' }, elements: [] })))).rejects.toThrow(
      'is not a label template',
    )
    await expect(readTemplateFile(jsonFile(JSON.stringify({ label: { width: 70, height: 37 } })))).rejects.toThrow(
      'is not a label template',
    )
  })
})
