export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black">
      <iframe
        src="/cluster.html"
        title="数字仪表盘"
        className="h-screen w-screen border-0"
      />
    </main>
  )
}
