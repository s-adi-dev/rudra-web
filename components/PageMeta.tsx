import { useEffect } from 'react';

interface PageMetaProps {
  title: string;
  description: string;
  url?: string;
  image?: string;
  twitterCard?: string;
  ogType?: string;
}

const updateMetaTag = (attribute: 'name' | 'property', name: string, content: string) => {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

const updateLinkRel = (rel: string, href: string) => {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
};

const updateJsonLd = (id: string, jsonLdObject: object) => {
  let element = document.head.querySelector(
    `script[type="application/ld+json"][data-schema-id="${id}"]`
  );

  if (!element) {
    element = document.createElement('script');
    element.setAttribute('type', 'application/ld+json');
    element.setAttribute('data-schema-id', id);
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(jsonLdObject);
};

const defaultImage =
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2000&auto=format&fit=crop';

const PageMeta: React.FC<PageMetaProps> = ({
  title,
  description,
  url,
  image,
  twitterCard = 'summary_large_image',
  ogType = 'website',
}) => {
  useEffect(() => {
    document.title = title;

    updateMetaTag('name', 'description', description);
    updateMetaTag(
      'name',
      'keywords',
      'Rudra Developers, Navi Mumbai real estate, luxury homes, commercial property, Taloja, Kharghar, Upper Kharghar, Panvel, RERA projects'
    );
    updateMetaTag('name', 'robots', 'index, follow');

    updateMetaTag('property', 'og:type', ogType);
    updateMetaTag('property', 'og:title', title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:image', image || defaultImage);
    updateMetaTag('property', 'og:locale', 'en_IN');
    updateMetaTag('property', 'og:site_name', 'Rudra Developers');
    updateMetaTag('property', 'og:url', url || window.location.href);

    updateMetaTag('property', 'twitter:card', twitterCard);
    updateMetaTag('property', 'twitter:title', title);
    updateMetaTag('property', 'twitter:description', description);
    updateMetaTag('property', 'twitter:image', image || defaultImage);
    updateMetaTag(
      'property',
      'twitter:image:alt',
      'Rudra Developers luxury real estate in Navi Mumbai, Kharghar, Upper Kharghar, Taloja, and Panvel'
    );

    updateLinkRel('canonical', url || window.location.href);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: 'Rudra Developers',
      description: description,
      url: url || window.location.href,
      logo: 'https://rudradevelopers.co/favicon.png',
      image: image || defaultImage,
      telephone: '+919321028412',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '2/3, near R.T.O Office, Ghotkamp Koyana Vele',
        addressLocality: 'Taloja',
        addressRegion: 'Maharashtra',
        postalCode: '410208',
        addressCountry: 'IN',
      },
      areaServed: ['Navi Mumbai', 'Kharghar', 'Upper Kharghar', 'Taloja', 'Panvel'],
      sameAs: ['https://rudradevelopers.co'],
    };

    updateJsonLd('rudra-developers-realestateagent', jsonLd);
  }, [title, description, url, image, twitterCard, ogType]);

  return null;
};

export default PageMeta;
