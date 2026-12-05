import type { TreatmentItem } from '../data/treatmentsData';

export const SITE_URL = 'https://drmeghapundir.in';
export const SITE_NAME = 'Derm Elixir';
export const DOCTOR_PAGE_PATH = '/best-dermatologist-in-varanasi-dr-megha-singh-pundir';
export const CLINIC_PHONE = '+91-9120010762';
export const CLINIC_ALT_PHONE = '+91-8003767830';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/clinic_interior.png`;
export const DOCTOR_IMAGE = `${SITE_URL}/megha_pundir_singh_coat.jpg`;
export const CLINIC_MAP_URL =
  'https://www.google.com/maps/place/Gyandeep+Medicare+Hospital/@25.2740197,83.0118726,17z/data=!3m1!4b1!4m6!3m5!1s0x398e336c645d6b6b:0x113ee64e6f38fa11!8m2!3d25.2740197!4d83.0118726!16s%2Fg%2F11lsmtd33f?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D';
export const CLINIC_MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.729792078696!2d83.0118726!3d25.2740197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e336c645d6b6b%3A0x113ee64e6f38fa11!2sGyandeep%20Medicare%20Hospital!5e0!3m2!1sen!2sin!4v1715678901234!5m2!1sen!2sin';
export const INTRO_VIDEO_EMBED_URL = 'https://www.youtube.com/embed/ifUytQr8hvU?autoplay=1';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface SchemaFaqItem {
  question: string;
  answer: string;
}

export interface MedicalProcedureInput {
  id?: string;
  name: string;
  description: string;
  procedureType?: string;
  howPerformed?: string;
  preparation?: string;
  followup?: string;
  bodyLocation?: string;
}

export interface MedicalConditionInput {
  id?: string;
  name: string;
  alternateName?: string;
  description: string;
  signsOrSymptoms?: string[];
  associatedAnatomy?: string;
  possibleTreatmentId?: string;
}

export const CLINIC_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'N1/66, Inside Gyandeep Medicare Hospital, Nagwa Road, Samne Ghat, Lanka',
  addressLocality: 'Varanasi',
  addressRegion: 'Uttar Pradesh',
  postalCode: '221005',
  addressCountry: 'IN',
};

export function buildOrganizationSchema() {
  return {
    '@type': ['Organization', 'MedicalOrganization'],
    '@id': `${SITE_URL}/#organization`,
    name: 'Derm Elixir',
    alternateName: 'Derm Elixir — Skin, Hair & Laser Clinic',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: DEFAULT_OG_IMAGE,
    },
    image: DEFAULT_OG_IMAGE,
    description:
      'Derm Elixir is a clinical dermatology, trichology, laser, and aesthetic skin care clinic in Varanasi founded by Dr. Megha Pundir Singh (MBBS, MD — Skin & V.D.).',
    founder: { '@id': `${SITE_URL}/#physician` },
    address: CLINIC_ADDRESS,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: CLINIC_PHONE,
        contactType: 'appointments',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: CLINIC_ALT_PHONE,
        contactType: 'customer support',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    sameAs: ['https://www.instagram.com/derm.elixir/'],
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@type': ['LocalBusiness', 'MedicalClinic'],
    '@id': `${SITE_URL}/#localbusiness`,
    name: 'Derm Elixir — Dr. Megha Pundir Singh Skin, Hair & Laser Clinic',
    image: [DEFAULT_OG_IMAGE, DOCTOR_IMAGE],
    url: SITE_URL,
    telephone: CLINIC_PHONE,
    priceRange: '₹500 - ₹15,000',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Card, Online Payment',
    medicalSpecialty: 'Dermatology',
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    founder: { '@id': `${SITE_URL}/#physician` },
    address: CLINIC_ADDRESS,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 25.2740197,
      longitude: 83.0118726,
    },
    hasMap: CLINIC_MAP_URL,
    areaServed: {
      '@type': 'City',
      name: 'Varanasi',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '20:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      bestRating: '5',
      ratingCount: '57',
    },
    sameAs: ['https://www.instagram.com/derm.elixir/'],
  };
}

export function buildPhysicianSchema() {
  return {
    '@type': 'Physician',
    '@id': `${SITE_URL}/#physician`,
    name: 'Dr. Megha Pundir Singh',
    alternateName: ['Dr. Megha Singh Pundir', 'Dr. Megha Pundir'],
    honorificPrefix: 'Dr.',
    jobTitle: 'Consultant Dermatologist, Trichologist & Aesthetic Physician',
    description:
      'Board-certified dermatologist (MBBS, MD — Skin & V.D.) with 10+ years of clinical experience in medical dermatology, trichology, US-FDA approved laser procedures, and aesthetic skin care in Varanasi.',
    image: DOCTOR_IMAGE,
    url: `${SITE_URL}${DOCTOR_PAGE_PATH}`,
    telephone: CLINIC_PHONE,
    medicalSpecialty: 'Dermatology',
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'MBBS',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'MD (Skin & V.D.)',
      },
    ],
    worksFor: { '@id': `${SITE_URL}/#localbusiness` },
    address: CLINIC_ADDRESS,
    knowsAbout: [
      'Medical Dermatology',
      'Acne & Acne Scar Revision',
      'Melasma & Pigmentation',
      'Trichology & Hair Restoration',
      'PRP & GFC Hair Therapy',
      'Laser Hair Reduction',
      'Botox & Dermal Fillers',
      'Chemical Peels',
      'HIFU & Skin Tightening',
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[], pageUrl: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildSpeakableWebPageSchema(opts: {
  url: string;
  title: string;
  description: string;
  pageType?: 'WebPage' | 'MedicalWebPage' | 'AboutPage' | 'CollectionPage' | 'FAQPage';
  speakableSelectors?: string[];
  aboutIds?: string[];
}) {
  const selectors =
    opts.speakableSelectors && opts.speakableSelectors.length > 0
      ? opts.speakableSelectors
      : ['h1', '.speakable-summary'];

  return {
    '@type': opts.pageType || 'MedicalWebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.title,
    description: opts.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    breadcrumb: { '@id': `${opts.url}#breadcrumb` },
    author: { '@id': `${SITE_URL}/#physician` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    ...(opts.aboutIds && opts.aboutIds.length > 0
      ? { about: opts.aboutIds.map((id) => ({ '@id': id })) }
      : {}),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: selectors,
    },
  };
}

export function buildFaqPageSchema(faqs: SchemaFaqItem[], pageUrl: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildMedicalProcedureSchema(proc: MedicalProcedureInput, pageUrl: string, index = 0) {
  const id = proc.id || `${pageUrl}#procedure${index > 0 ? `-${index + 1}` : ''}`;
  return {
    '@type': 'MedicalProcedure',
    '@id': id,
    name: proc.name,
    description: proc.description,
    procedureType: proc.procedureType || 'NonSurgicalProcedure',
    relevantSpecialty: {
      '@type': 'MedicalSpecialty',
      name: 'Dermatology',
    },
    ...(proc.howPerformed ? { howPerformed: proc.howPerformed } : {}),
    ...(proc.preparation ? { preparation: proc.preparation } : {}),
    ...(proc.followup ? { followup: proc.followup } : {}),
    ...(proc.bodyLocation ? { bodyLocation: proc.bodyLocation } : {}),
    performer: { '@id': `${SITE_URL}/#physician` },
  };
}

export function buildMedicalConditionSchema(cond: MedicalConditionInput, pageUrl: string, index = 0) {
  const id = cond.id || `${pageUrl}#condition${index > 0 ? `-${index + 1}` : ''}`;
  return {
    '@type': 'MedicalCondition',
    '@id': id,
    name: cond.name,
    ...(cond.alternateName ? { alternateName: cond.alternateName } : {}),
    description: cond.description,
    associatedAnatomy: {
      '@type': 'AnatomicalStructure',
      name: cond.associatedAnatomy || 'Skin',
    },
    ...(cond.signsOrSymptoms && cond.signsOrSymptoms.length > 0
      ? {
          signOrSymptom: cond.signsOrSymptoms.map((s) => ({
            '@type': 'MedicalSignOrSymptom',
            name: s,
          })),
        }
      : {}),
    ...(cond.possibleTreatmentId
      ? {
          possibleTreatment: {
            '@id': cond.possibleTreatmentId,
          },
        }
      : {}),
  };
}

/**
 * Derives an accurate MedicalCondition schema object for any TreatmentItem.
 */
export function getConditionForTreatment(
  treatment: TreatmentItem,
  procedureId: string
): MedicalConditionInput {
  const slug = treatment.slug;
  const cat = treatment.category;

  if (slug.includes('melasma')) {
    return {
      name: 'Melasma',
      alternateName: 'Chloasma',
      description: 'Chronic patchy brown or greyish-brown facial hyperpigmentation triggered by UV exposure, genetics, or hormonal fluctuations.',
      signsOrSymptoms: ['Brown facial patches', 'Symmetrical cheek or forehead pigmentation', 'Darkened upper lip skin'],
      associatedAnatomy: 'Facial Skin',
      possibleTreatmentId: procedureId,
    };
  }
  if (slug.includes('scar') || slug.includes('stretch-marks') || slug.includes('keloid')) {
    return {
      name: slug.includes('keloid') ? 'Keloid Scarring' : slug.includes('stretch') ? 'Striae Distensae (Stretch Marks)' : 'Acne & Cutaneous Scarring',
      description: 'Textural skin depressions, fibrous bands, or raised collagen scars resulting from inflammatory acne, injury, or skin stretching.',
      signsOrSymptoms: ['Pitted or rolling skin depressions', 'Uneven skin texture', 'Raised or discolored scar tissue'],
      associatedAnatomy: 'Dermis and Epidermis',
      possibleTreatmentId: procedureId,
    };
  }
  if (slug.includes('acne') || slug.includes('peel-for-acne')) {
    return {
      name: 'Acne Vulgaris',
      alternateName: 'Acne and Pimples',
      description: 'Inflammatory pilosebaceous skin condition characterized by comedones, papules, pustules, and nodules.',
      signsOrSymptoms: ['Blackheads and whiteheads', 'Inflamed papules and pustules', 'Excess sebum production', 'Jawline or facial breakouts'],
      associatedAnatomy: 'Pilosebaceous Unit (Skin)',
      possibleTreatmentId: procedureId,
    };
  }
  if (slug.includes('pigmentation') || slug.includes('sun-spots') || slug.includes('freckles') || slug.includes('age-spots') || slug.includes('uneven-skin')) {
    return {
      name: 'Hyperpigmentation',
      alternateName: 'Post-Inflammatory Hyperpigmentation & Dyschromia',
      description: 'Localized excess melanin production causing dark spots, sun spots, freckles, or uneven complexion.',
      signsOrSymptoms: ['Dark spots and patches', 'Uneven skin tone', 'Post-acne dark marks'],
      associatedAnatomy: 'Epidermis and Dermis',
      possibleTreatmentId: procedureId,
    };
  }
  if (slug.includes('eczema') || slug.includes('dermatitis')) {
    return {
      name: slug.includes('seborrheic') ? 'Seborrheic Dermatitis' : 'Eczema (Atopic & Contact Dermatitis)',
      description: 'Chronic or allergic skin inflammation causing dryness, pruritus, erythema, and compromised skin barrier.',
      signsOrSymptoms: ['Dry, itchy skin patches', 'Redness and scaling', 'Skin barrier irritation'],
      associatedAnatomy: 'Skin',
      possibleTreatmentId: procedureId,
    };
  }
  if (slug.includes('psoriasis')) {
    return {
      name: 'Psoriasis',
      description: 'Immune-mediated inflammatory skin or nail disorder marked by accelerated skin cell turnover and silvery-white scaly plaques.',
      signsOrSymptoms: ['Well-demarcated scaly plaques', 'Skin or scalp flaking', 'Erythema and itching'],
      associatedAnatomy: slug.includes('scalp') ? 'Scalp' : slug.includes('nail') ? 'Nails' : 'Skin',
      possibleTreatmentId: procedureId,
    };
  }
  if (slug.includes('vitiligo')) {
    return {
      name: 'Vitiligo',
      description: 'Acquired pigmentary disorder resulting in progressive loss of melanocytes and depigmented skin patches.',
      signsOrSymptoms: ['Depigmented white patches', 'Loss of skin color'],
      associatedAnatomy: 'Melanocytes (Skin)',
      possibleTreatmentId: procedureId,
    };
  }
  if (slug.includes('rosacea')) {
    return {
      name: 'Rosacea',
      description: 'Chronic neurovascular inflammatory facial dermatosis causing persistent central facial flushing and visible capillaries.',
      signsOrSymptoms: ['Facial flushing and redness', 'Visible telangiectasia', 'Sensitive reactive skin'],
      associatedAnatomy: 'Facial Skin',
      possibleTreatmentId: procedureId,
    };
  }
  if (slug.includes('fungal') || slug.includes('dandruff') || slug.includes('seborrheic')) {
    return {
      name: slug.includes('nail') ? 'Onychomycosis (Fungal Nail Infection)' : 'Cutaneous Fungal Infection & Seborrheic Scaling',
      description: 'Superficial fungal or yeast overgrowth affecting skin, scalp, or nails.',
      signsOrSymptoms: ['Itching and scaling', 'Ring-shaped rashes or nail discoloration', 'Flaking scalp'],
      associatedAnatomy: slug.includes('nail') ? 'Nails' : slug.includes('scalp') || slug.includes('dandruff') ? 'Scalp' : 'Skin',
      possibleTreatmentId: procedureId,
    };
  }
  if (cat === 'Hair Treatments' || slug.includes('hair') || slug.includes('alopecia')) {
    return {
      name: slug.includes('alopecia-areata') ? 'Alopecia Areata' : 'Androgenetic Alopecia & Telogen Effluvium (Hair Loss)',
      description: 'Progressive follicular miniaturization, patchy hair loss, or diffuse hair shedding affecting scalp density.',
      signsOrSymptoms: ['Excessive daily hair shedding', 'Thinning crown or widening part', 'Patchy hair loss'],
      associatedAnatomy: 'Hair Follicles and Scalp',
      possibleTreatmentId: procedureId,
    };
  }
  if (cat === 'Laser Treatments' && slug.includes('hair')) {
    return {
      name: 'Hirsutism & Unwanted Body Hair',
      description: 'Excessive or unwanted terminal hair growth on face or body suitable for medical laser hair reduction.',
      signsOrSymptoms: ['Coarse unwanted facial or body hair', 'Ingrown hairs and razor bumps'],
      associatedAnatomy: 'Hair Follicles',
      possibleTreatmentId: procedureId,
    };
  }
  if (cat === 'Cosmetic Injectables' || cat === 'Anti-Aging Treatments') {
    return {
      name: 'Cutaneous Photoaging & Facial Rhytids',
      alternateName: 'Wrinkles, Fine Lines & Skin Laxity',
      description: 'Age-related loss of dermal collagen, elastin, and facial volume leading to dynamic lines, folds, and skin laxity.',
      signsOrSymptoms: ['Forehead lines and crow’s feet', 'Loss of jawline definition', 'Nasolabial folds and skin laxity'],
      associatedAnatomy: 'Facial Skin and Subcutaneous Tissue',
      possibleTreatmentId: procedureId,
    };
  }
  if (cat === 'Mole / Wart / Skin Tag') {
    return {
      name: 'Benign Cutaneous Lesions (Moles, Warts & Skin Tags)',
      description: 'Superficial benign epidermal or viral growths including melanocytic nevi, verruca vulgaris, acrochordons, and xanthelasma.',
      signsOrSymptoms: ['Raised skin tags or moles', 'Rough viral warts', 'Eyelid lipid deposits'],
      associatedAnatomy: 'Epidermis',
      possibleTreatmentId: procedureId,
    };
  }
  if (cat === 'Nail Treatments') {
    return {
      name: 'Nail Unit Disorders',
      description: 'Medical and structural nail conditions including fungal onychomycosis, ingrown toenails, nail psoriasis, and dystrophy.',
      signsOrSymptoms: ['Brittle or thickened nails', 'Painful ingrown nail edges', 'Nail discoloration'],
      associatedAnatomy: 'Fingernails and Toenails',
      possibleTreatmentId: procedureId,
    };
  }
  if (slug.includes('hyperhidrosis') || slug.includes('sweating')) {
    return {
      name: 'Primary Hyperhidrosis',
      description: 'Excessive eccrine sweat gland activity affecting underarms, palms, or soles beyond thermoregulatory needs.',
      signsOrSymptoms: ['Excessive underarm or palmar sweating'],
      associatedAnatomy: 'Eccrine Sweat Glands',
      possibleTreatmentId: procedureId,
    };
  }

  return {
    name: `${treatment.name} Indications`,
    description: treatment.shortDescription,
    signsOrSymptoms: treatment.symptoms,
    associatedAnatomy: 'Skin and Hair',
    possibleTreatmentId: procedureId,
  };
}

export const CORE_MEDICAL_PROCEDURES: MedicalProcedureInput[] = [
  {
    name: 'Acne & Acne Scar Revision',
    description: 'Medical acne therapy combined with Microneedling RF, subcision, chemical peels, and fractional laser resurfacing.',
    procedureType: 'NonSurgicalProcedure',
    bodyLocation: 'Face and Back',
  },
  {
    name: 'PRP & GFC Hair Restoration',
    description: 'Autologous Platelet-Rich Plasma and Growth Factor Concentrate scalp therapy for hair fall and thinning.',
    procedureType: 'NonSurgicalProcedure',
    bodyLocation: 'Scalp',
  },
  {
    name: 'US-FDA Approved Laser Hair Reduction & Pigmentation Toning',
    description: 'Triple-wavelength laser hair reduction and Q-switched Nd:YAG laser toning calibrated for Indian skin phototypes.',
    procedureType: 'NonSurgicalProcedure',
    bodyLocation: 'Face and Body',
  },
  {
    name: 'Botox, Dermal Fillers & HIFU Anti-Aging',
    description: 'Non-surgical facial rejuvenation, wrinkle relaxation, hyaluronic acid fillers, and HIFU skin lifting.',
    procedureType: 'NonSurgicalProcedure',
    bodyLocation: 'Face and Neck',
  },
];

export const CORE_MEDICAL_CONDITIONS: MedicalConditionInput[] = [
  {
    name: 'Acne Vulgaris & Acne Scars',
    description: 'Hormonal, cystic, and comedonal acne as well as boxcar, rolling, and ice-pick acne scarring.',
    signsOrSymptoms: ['Active breakouts', 'Cystic acne', 'Depressed acne scars'],
    associatedAnatomy: 'Skin',
  },
  {
    name: 'Melasma & Hyperpigmentation',
    description: 'Hormonal facial pigmentation, sun spots, freckles, and post-inflammatory dark marks.',
    signsOrSymptoms: ['Brown patches on cheeks', 'Dark spots', 'Uneven skin tone'],
    associatedAnatomy: 'Facial Skin',
  },
  {
    name: 'Androgenetic Alopecia & Hair Fall',
    description: 'Male and female pattern hair thinning, telogen effluvium, alopecia areata, and scalp disorders.',
    signsOrSymptoms: ['Excessive hair shedding', 'Thinning hairline', 'Scalp flaking'],
    associatedAnatomy: 'Scalp and Hair Follicles',
  },
  {
    name: 'Eczema, Psoriasis & Clinical Dermatoses',
    description: 'Chronic inflammatory and allergic skin conditions requiring medical dermatology management.',
    signsOrSymptoms: ['Dry itchy patches', 'Scaly plaques', 'Skin allergies'],
    associatedAnatomy: 'Skin',
  },
];

export interface PageSchemaOptions {
  url: string;
  title: string;
  description: string;
  pageType?: 'WebPage' | 'MedicalWebPage' | 'AboutPage' | 'CollectionPage' | 'FAQPage';
  breadcrumbs?: BreadcrumbItem[];
  faqs?: SchemaFaqItem[];
  procedures?: MedicalProcedureInput[];
  conditions?: MedicalConditionInput[];
  speakableSelectors?: string[];
  blogPosting?: {
    headline: string;
    description: string;
    image: string;
    authorName?: string;
    datePublished?: string;
    section?: string;
  };
}

export function buildPageSchemaGraph(opts: PageSchemaOptions) {
  const graph: Record<string, any>[] = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildPhysicianSchema(),
    buildWebSiteSchema(),
  ];

  const breadcrumbs =
    opts.breadcrumbs && opts.breadcrumbs.length > 0
      ? opts.breadcrumbs
      : [{ name: 'Home', url: SITE_URL }];

  graph.push(buildBreadcrumbSchema(breadcrumbs, opts.url));

  const aboutIds: string[] = [`${SITE_URL}/#localbusiness`, `${SITE_URL}/#physician`];

  if (opts.procedures && opts.procedures.length > 0) {
    opts.procedures.forEach((proc, idx) => {
      const node = buildMedicalProcedureSchema(proc, opts.url, idx);
      graph.push(node);
      aboutIds.push(node['@id']);
    });
  }

  if (opts.conditions && opts.conditions.length > 0) {
    opts.conditions.forEach((cond, idx) => {
      const node = buildMedicalConditionSchema(cond, opts.url, idx);
      graph.push(node);
      aboutIds.push(node['@id']);
    });
  }

  if (opts.faqs && opts.faqs.length > 0) {
    const faqNode = buildFaqPageSchema(opts.faqs, opts.url);
    graph.push(faqNode);
    aboutIds.push(faqNode['@id']);
  }

  if (opts.blogPosting) {
    const postNode = {
      '@type': 'BlogPosting',
      '@id': `${opts.url}#article`,
      mainEntityOfPage: { '@id': `${opts.url}#webpage` },
      headline: opts.blogPosting.headline,
      description: opts.blogPosting.description,
      image: opts.blogPosting.image,
      articleSection: opts.blogPosting.section || 'Dermatology',
      datePublished: opts.blogPosting.datePublished || new Date().toISOString(),
      author: {
        '@type': 'Person',
        name: opts.blogPosting.authorName || 'Dr. Megha Pundir Singh',
      },
      publisher: { '@id': `${SITE_URL}/#organization` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: opts.speakableSelectors || ['h1', '.speakable-summary'],
      },
    };
    graph.push(postNode);
    aboutIds.push(postNode['@id']);
  }

  graph.push(
    buildSpeakableWebPageSchema({
      url: opts.url,
      title: opts.title,
      description: opts.description,
      pageType: opts.pageType,
      speakableSelectors: opts.speakableSelectors,
      aboutIds,
    })
  );

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

