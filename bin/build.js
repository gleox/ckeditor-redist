import esbuild from 'esbuild'
import { readFileSync } from 'fs'
import { join } from 'path'

const isDev = process.argv.includes('--dev')

const pkgPath = join(process.cwd(), 'node_modules', 'ckeditor5', 'package.json')
const { version: ckVersion } = JSON.parse(readFileSync(pkgPath, 'utf8'))

async function compile(options) {
    const context = await esbuild.context(options)

    if (isDev) {
        await context.watch()
    } else {
        await context.rebuild()
        await context.dispose()
    }
}

const defaultOptions = {
    define: {
        'process.env.NODE_ENV': isDev ? `'development'` : `'production'`,
        'CKEDITOR_VERSION': JSON.stringify(ckVersion),
    },
    bundle: true,
    mainFields: ['module', 'main'],
    platform: 'browser',
    sourcemap: isDev ? 'inline' : false,
    sourcesContent: isDev,
    treeShaking: true,
    target: ['es2020'],
    minify: !isDev,
    banner: {
        js: `/**\n * CKEditor 5 Redistributable Bundle\n * Version: ${ckVersion}\n * Build Date: ${new Date().toISOString()}\n */`,
    },
    plugins: [{
        name: 'watchPlugin',
        setup: function (build) {
            build.onStart(() => {
                console.log(`Build started at ${new Date(Date.now()).toLocaleTimeString()}: ${build.initialOptions.outfile}`)
            })

            build.onEnd((result) => {
                if (result.errors.length > 0) {
                    console.log(`Build failed at ${new Date(Date.now()).toLocaleTimeString()}: ${build.initialOptions.outfile}`, result.errors)
                } else {
                    console.log(`Build finished at ${new Date(Date.now()).toLocaleTimeString()}: ${build.initialOptions.outfile}`)
                }
            })
        }
    }],
}

compile({
    ...defaultOptions,
    entryPoints: ['src/index.js'],
    outfile: 'dist/ckeditor5.js',
    format: 'iife',
    loader: {
        '.svg': 'dataurl',
        '.css': 'css',
    }
})
