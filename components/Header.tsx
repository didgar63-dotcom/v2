export default function Header() {
  return (
    <header className="bg-white/60 backdrop-blur sticky top-0 border-b">
      <div className="container flex items-center justify-between py-3">
        <div className="text-sky-600 font-semibold">دیدگر</div>
        <nav className="space-x-4">
          <a href="#" className="text-sm">Upload</a>
          <a href="#" className="text-sm">Timeline</a>
          <a href="#" className="text-sm">Reports</a>
        </nav>
      </div>
    </header>
  )
}
