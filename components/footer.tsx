export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 py-12 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Gufran Ansari. All rights reserved.</p>
          <p className="text-sm text-muted-foreground">
             <span className="text-primary"></span> {" "}
            <span className="text-primary"></span>
          </p>
        </div>
      </div>
    </footer>
  )
}
