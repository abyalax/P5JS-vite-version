import { defineConfig } from 'vite'
import { viteExternalsPlugin } from 'vite-plugin-externals'

export default defineConfig({
    plugins: [
        viteExternalsPlugin({
            'p5.sound': 'p5', // p5.sound ter-attach ke p5 global
            'p5.collide2d': 'collide' // collide disimpan di global variable `collide`
        })
    ]
})
