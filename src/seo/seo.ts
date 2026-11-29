
export const SITE_URL = 'https://wisefoxx.in';
const SITE_NAME = 'WISE FOXX REALTY';

type PageSEO = {
  title: string;
  description: string;
  path: string;
};

export const pageSEO: Record<string, PageSEO> = {
  Home: {
    title: 'Wise Foxx Realty | Real Estate Assets & Investment',
    description:
      'Explore commercial real estate, land mandates, leasing and investment opportunities across Pune, Mumbai, Dubai and India.',
    path: '/',
  },

  'About Us': {
    title: 'About Wise Foxx Realty | Real Estate & Asset Management',
    description:
      'Discover Wise Foxx Realty, its real estate expertise, asset management approach and property mandates across India.',
    path: '/about-us',
  },

  Services: {
    title: 'Real Estate Services | Wise Foxx Realty',
    description:
      'Explore office leasing, retail spaces, bank leasing, land joint ventures, pre-leased assets and real estate asset management.',
    path: '/services',
  },

  'Why Wise Foxx': {
    title: 'Why Wise Foxx Realty | A Strategic Real Estate Approach',
    description:
      'Learn about the Wise Foxx approach to real estate opportunities, direct mandates, market intelligence and investment strategy.',
    path: '/why-wise-foxx',
  },

  Locations: {
    title: 'Our Locations | Pune, Mumbai & Dubai | Wise Foxx Realty',
    description:
      'Explore Wise Foxx Realty’s presence in Pune, Mumbai and Dubai, with land mandate coverage across selected Indian states.',
    path: '/locations',
  },

  Inventory: {
    title: 'Property Inventory & Investment Opportunities | Wise Foxx Realty',
    description:
      'Explore land mandates, premium showrooms and Grade-A office opportunities. Contact Wise Foxx Realty for availability and details.',
    path: '/inventory',
  },

  Contact: {
    title: 'Contact Wise Foxx Realty | Property & Investment Enquiries',
    description:
      'Connect with Wise Foxx Realty for commercial property, land acquisition, leasing, asset management and investment enquiries.',
    path: '/contact',
  },
};

export function getPageSEO(page: string): PageSEO {
  return pageSEO[page] ?? pageSEO.Home;
}

function getBreadcrumbSchema(page: string, metadata: PageSEO) {
  if (metadata.path === '/') {
    return null;
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${metadata.path}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: page,
        item: `${SITE_URL}${metadata.path}`,
      },
    ],
  };
}

export function getStructuredData(page: string) {
  const metadata = getPageSEO(page);
  const pageURL = `${SITE_URL}${metadata.path}`;

  
  const organization = {
    '@type': 'RealEstateAgent',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    description: pageSEO.Home.description,
    telephone: '+91 98500 11577',
    email: 'info.wisefoxx@gmail.com',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91 98500 11577',
      email: 'info.wisefoxx@gmail.com',
      contactType: 'business enquiries',
    },
    knowsAbout: [
      'Commercial real estate',
      'Office leasing and sales',
      'Retail properties and showrooms',
      'Bank leasing',
      'Land joint ventures',
      'Pre-leased commercial assets',
      'Real estate asset management',
      'Finance and investment advisory',
    ],
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-IN',
  };

  const webpage = {
    '@type': 'WebPage',
    '@id': `${pageURL}#webpage`,
    url: pageURL,
    name: metadata.title,
    description: metadata.description,
    isPartOf: {
      '@id': `${SITE_URL}/#website`,
    },
    about: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-IN',
  };

  const breadcrumb = getBreadcrumbSchema(page, metadata);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      website,
      webpage,
      ...(breadcrumb ? [breadcrumb] : []),
    ],
  };
}

function setMeta(
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

function setCanonical(url: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );

  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }

  element.href = url;
}

function setStructuredData(page: string) {
  let element = document.head.querySelector<HTMLScriptElement>(
    'script#wise-foxx-structured-data',
  );

  if (!element) {
    element = document.createElement('script');
    element.id = 'wise-foxx-structured-data';
    element.type = 'application/ld+json';
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(getStructuredData(page)).replace(
    /</g,
    '\\u003c',
  );
}

export function updatePageSEO(page: string) {
  const metadata = getPageSEO(page);
  const canonicalURL = `${SITE_URL}${metadata.path}`;

  document.title = metadata.title;

  setMeta('name', 'description', metadata.description);

  setMeta('property', 'og:title', metadata.title);
  setMeta('property', 'og:description', metadata.description);
  setMeta('property', 'og:url', canonicalURL);
  setMeta('property', 'og:type', 'website');
  setMeta('property', 'og:site_name', SITE_NAME);

  setMeta('name', 'twitter:card', 'summary');
  setMeta('name', 'twitter:title', metadata.title);
  setMeta('name', 'twitter:description', metadata.description);

  setCanonical(canonicalURL);
  setStructuredData(page);
}
