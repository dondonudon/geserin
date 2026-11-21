import type { Metadata } from 'next';
import { RootDocument } from '@/components/RootDocument';
import { getDictionary } from '@/i18n';
import { buildMetadata } from '@/lib/metadata';

const dict = getDictionary('en');

export const metadata: Metadata = buildMetadata(dict);

/** English root layout — owns `<html lang="en">` for `/en`. */
export default function EnLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument dict={dict}>{children}</RootDocument>;
}
