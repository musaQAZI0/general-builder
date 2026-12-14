const paths = {
  Overview: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  Requests: "M8 3H5v18h14V3h-3 M9 2h6v4H9z M9 11h6 M9 16h6",
  Services: "m14 6 4-4 4 4-4 4-4-4Z M14 10 4 20l-2-2L12 8 M3 3l5 1 1 5-2 2-5-5Z",
  Accounts: "M3 5h18v15H3z M3 9h18 M15 14h3",
  Support: "M4 13v-2a8 8 0 0 1 16 0v2 M4 12H2v6h4v-6Z M20 12h2v6h-4v-6Z M20 18v3h-7",
  Arrow: "M4 12h16 m-6-6 6 6-6 6",
  Plus: "M12 5v14 M5 12h14",
};

export default function DashboardIcon({ name, className = "h-5 w-5" }: { name: keyof typeof paths; className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}><path d={paths[name]} /></svg>;
}
