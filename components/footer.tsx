export function Footer() {
  return (
    <footer className="border-t border-border py-8 no-print">
      <div className="editorial-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} Akhilesh Kumar Yadav</span>
        <span className="font-mono">Lucknow, India</span>
      </div>
    </footer>
  )
}
