import type { Metadata } from "next";

// Draft page: text not yet approved. Remove this file once final copy is in.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
