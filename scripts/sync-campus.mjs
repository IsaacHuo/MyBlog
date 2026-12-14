// Optional local campus build. A clean checkout has no map until explicitly synced.
import { cpSync, existsSync, realpathSync } from 'node:fs'
import { resolve, join } from 'node:path'

const source = [process.env.CAMPUS_DIST, 'pixel-bfu/dist', '../bjfu_pixel_map/bjfu-pixel-map/dist']
  .find(dir => dir && existsSync(join(dir, 'index.html')))
if (!source) throw new Error('Build the map first or set CAMPUS_DIST to its output directory.')
const target = resolve('public/pixel-bfu')
if (existsSync(target) && realpathSync(target) !== target) throw new Error('Refusing to overwrite a linked directory')
cpSync(source, target, { recursive: true })
