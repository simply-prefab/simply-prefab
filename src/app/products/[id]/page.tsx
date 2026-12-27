import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';
import { productSeo } from '@/data/productSeo';
import { pageMeta } from '@/lib/seo';
import ProductDetail from '@/components/ProductDetail';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return {};
  const seo = productSeo[id];
  return pageMeta(
    `/products/${id}`,
    seo?.title ?? product.name,
    seo?.description ?? product.description,
    product.image,
  );
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
