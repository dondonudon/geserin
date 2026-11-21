import type { Metadata } from 'next';
import { RootDocument } from '@/components/RootDocument';
import { getDictionary } from '@/i18n';
import { buildMetadata } from '@/lib/metadata';

const dict = getDictionary('id');

export const metadata: Metadata = buildMetadata(dict);

/** Indonesian root layout — owns `<html lang="id">` for `/`. */
export default function IdLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument dict={dict}>{children}</RootDocument>;
}
