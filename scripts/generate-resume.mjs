import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = resolve(root, 'public/files/adhavan-resume-placeholder.pdf')

const lines = [
  ['F2', 24, 72, 760, 'Adhavan T S B'],
  ['F1', 11, 72, 740, 'AI Engineer / Full Stack Developer'],
  ['F1', 9, 72, 724, 'Chennai, India  |  adhavan@example.com'],
  ['F1', 10, 72, 680, 'PLACEHOLDER RESUME'],
  ['F1', 10, 72, 662, 'Replace this file with the portfolio owner\'s real resume before publishing.'],
  ['F1', 10, 72, 644, 'The portfolio links to this path from the Experience and Contact sections.'],
  ['F1', 10, 72, 626, 'Suggested filename: public/files/adhavan-resume.pdf'],
  ['F1', 10, 72, 608, 'Then update profile.resumeUrl in src/data/portfolio.ts.'],
]

const stream = lines
  .map(
    ([font, size, x, y, text]) =>
      `BT /${font} ${size} Tf ${x} ${y} Td (${text.replace(/([()\\])/g, '\\$1')}) Tj ET`,
  )
  .join('\n')

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
]

let pdf = '%PDF-1.4\n'
const offsets = []
for (let i = 0; i < objects.length; i += 1) {
  offsets.push(Buffer.byteLength(pdf))
  pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`
}
const xref = Buffer.byteLength(pdf)
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
pdf += offsets
  .map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`)
  .join('')
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`

mkdirSync(dirname(output), { recursive: true })
writeFileSync(output, pdf, 'binary')
console.log(`Wrote ${output}`)
