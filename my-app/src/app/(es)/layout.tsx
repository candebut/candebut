import Document, { metadataFor, viewport } from '@/components/Document';

export const metadata = metadataFor('es');
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang='es'>{children}</Document>;
}
