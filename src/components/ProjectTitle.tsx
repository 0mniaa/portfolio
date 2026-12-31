export function ProjectTitle({ name, kind }: { name: string; kind: string }) {
  return (
    <header className="ptitle">
      <h2>{name}</h2>
      <p>{kind}</p>
    </header>
  )
}
