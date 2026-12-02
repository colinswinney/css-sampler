import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { demoDocument, getDemoSource } from '../../../lib/demos';

export const getStaticPaths = (async () => {
  const features = await getCollection('features');
  return features.flatMap((feature) =>
    feature.data.demos.map((demo) => ({
      params: { feature: feature.id, slug: demo.slug },
      props: { title: `${demo.title} – ${feature.data.title}` },
    })),
  );
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params, props }) => {
  const source = getDemoSource(params.feature!, params.slug!);
  return new Response(demoDocument(props.title, source), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
};
