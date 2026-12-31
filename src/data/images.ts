// Any image dropped into src/assets/projects/<project id>/ shows up automatically.
const files = import.meta.glob<string>('../assets/projects/*/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG}', { eager: true, query: '?url', import: 'default' })

export function imagesFor(id: string) {
  const all = Object.keys(files)
    .filter((path) => path.split('/').at(-2) === id)
    .sort()
    .map((path) => {
      const name = path.split('/').at(-1)!.replace(/\.\w+$/, '')
      return { src: files[path], name, caption: name.replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ') }
    })
  return { cover: all.find((i) => i.name.toLowerCase() === 'cover'), gallery: all.filter((i) => i.name.toLowerCase() !== 'cover') }
}
