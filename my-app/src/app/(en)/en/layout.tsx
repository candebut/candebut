import Document, { metadataFor, viewport } from '@/components/Document';

export const metadata = metadataFor('en');
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang='en'>{children}</Document>;
}
