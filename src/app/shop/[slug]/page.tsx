import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductBySlug, getRelatedProducts, YOIDEN_PRODUCTS } from '@/data/products';
import { buildProductDetailSchema } from '@/data/seo';
import { JsonLd } from '@/components/JsonLd';
import { ProductDetailClient } from '@/components/ProductDetailClient';

export const dynamicParams = false;

export function generateStaticParams() {
  return YOIDEN_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {};
  }

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Lets Pickleball India',
      url: product.shareUrl,
      title: product.seoTitle,
      description: product.seoDescription,
      images: [
        {
          url: product.ogImageJpg,
          width: 1200,
          height: 630,
          type: 'image/jpeg',
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.seoTitle,
      description: product.seoDescription,
      images: [product.ogImageJpg],
    },
    other: {
      'product:price:amount': String(product.priceInr),
      'product:price:currency': 'INR',
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product.slug);

  return (
    <>
      <JsonLd data={buildProductDetailSchema(product)} />
      <ProductDetailClient product={product} related={related} />
    </>
  );
}
