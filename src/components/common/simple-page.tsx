export function SimplePage({ title, description, children }: { title: string; description: string; children?: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-neutral-950">{title}</h1>
      <p className="mt-3 max-w-2xl text-neutral-500">{description}</p>
      {children ? <div className="mt-8">{children}</div> : null}
    </main>
  );
}
