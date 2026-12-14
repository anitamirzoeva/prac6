import autoprefixer from 'autoprefixer'
import sort from 'postcss-sort-media-queries'
export default { plugins: [autoprefixer(), sort({ sort: 'mobile-first' })] }
