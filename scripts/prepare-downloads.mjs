import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { zipSync } from 'fflate'

const root = fileURLToPath(new URL('../', import.meta.url))

export async function prepareDownloads() {
  const output = join(root, 'dist/downloads')
  const sources = ['.github', 'docs', 'public', 'scripts', 'src', 'tests', '.gitignore',
    'CONTRIBUTING.md', 'README.md', 'index.html', 'package.json', 'package-lock.json', 'vite.config.js']
  const files = {}
  async function include(relative, directory) {
    if (directory) {
      for (const entry of await readdir(join(root, relative), {withFileTypes: true})) {
        if (entry.isDirectory() || entry.isFile()) await include(relative + '/' + entry.name, entry.isDirectory())
      }
    } else {
      files['codetree-garden/' + relative] = new Uint8Array(await readFile(join(root, relative)))
    }
  }
  for (const name of sources) await include(name, ['.github', 'docs', 'public', 'scripts', 'src', 'tests'].includes(name))
  // Attach a cloneable local repository when the build is made from a clean Git checkout.
  try {
    const clean = !execFileSync('git', ['status', '--porcelain'], {cwd: root, stdio:['ignore','pipe','ignore'], encoding:'utf8'}).trim()
    if (clean) {
      const branches = execFileSync('git', ['for-each-ref', '--format=%(refname)', '--points-at=HEAD', 'refs/heads'], {cwd:root, encoding:'utf8'}).trim().split(/\s+/).filter(Boolean)
      const bundle = execFileSync('git', ['bundle', 'create', '-', 'HEAD', ...branches], {cwd:root, stdio:['ignore','pipe','ignore'], maxBuffer:16*1024*1024})
      files['codetree-garden/codetree-garden.bundle'] = new Uint8Array(bundle)
    }
  } catch { /* A source ZIP without Git metadata can also build the complete site. */ }
  await mkdir(output, {recursive:true})
  await copyFile(join(root, 'docs/tree-request.md'), join(output, 'tree-request.md'))
  await writeFile(join(output, 'codetree-garden.zip'), zipSync(files, {level:6}))
}
