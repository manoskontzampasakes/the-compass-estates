/** Re-mounts on navigation so each page enters with a short, quiet fade. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
