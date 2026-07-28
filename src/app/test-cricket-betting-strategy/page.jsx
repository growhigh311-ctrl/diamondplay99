import React from 'react';
import BlogDetails from '../../page-templates/BlogDetails.jsx';
import brand from '../../config/brand.js';

export async function generateMetadata() {
  return {
    title: "Test Cricket Betting 101: A Strategic Guide to Sessions & New Ball Dynamics",
    description: "Master Test cricket betting! Learn how to analyze match sessions, leverage new ball statistics, and understand the critical \"Draw\" market in the longest format of the game.",
    alternates: {
      canonical: `https://${brand.domain}/test-cricket-betting-strategy/`,
    }
  };
}

export default function Page() {
  return <BlogDetails slug="test-cricket-betting-strategy" />;
}
