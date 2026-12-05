/**
 * Unique treatment page slugs matching frontend/src/data/treatmentsData.ts.
 * Kept self-contained in backend so sitemap generation works even if frontend
 * source is deployed separately.
 */
const BASE_TREATMENT_SLUGS = [
  // Skin Treatments
  'acne-treatment',
  'hormonal-acne-treatment',
  'adult-acne-treatment',
  'teen-acne-treatment',
  'acne-scar-treatment',
  'box-scar-treatment',
  'ice-pick-scar-treatment',
  'rolling-scar-treatment',
  'chemical-peel-for-acne',
  'laser-acne-treatment',
  'melasma-treatment',
  'hyperpigmentation-treatment',
  'sun-spots-treatment',
  'freckles-treatment',
  'age-spots-treatment',
  'post-inflammatory-pigmentation-pih',
  'uneven-skin-tone-treatment',
  'skin-brightening-treatment',
  'hydra-facial',
  'oxygen-facial',
  'medi-facial',
  'oxygeneo-facial',
  'carbon-laser-peel',
  'glass-skin-facial',
  'skin-polishing',
  'skin-tightening',
  'anti-aging-treatment',
  'collagen-boosting-treatment',
  'eczema',
  'psoriasis',
  'vitiligo',
  'rosacea',
  'fungal-infection',
  'urticaria',
  'skin-allergy',
  'contact-dermatitis',
  'seborrheic-dermatitis',
  'bacterial-skin-infection',

  // Hair Treatments
  'hair-fall-treatment',
  'female-hair-loss-treatment',
  'male-pattern-baldness',
  'alopecia-treatment',
  'alopecia-areata',
  'diffuse-hair-loss',
  'prp-hair-treatment',
  'qr678-hair-therapy',
  'gfc-hair-treatment',
  'mesotherapy-for-hair',
  'hair-growth-factor-therapy',
  'dandruff-treatment',
  'scalp-psoriasis',
  'itchy-scalp',
  'seborrheic-scalp',
  'oily-scalp-treatment',

  // Laser Treatments
  'laser-hair-reduction',
  'full-body-laser-hair-removal',
  'face-laser-hair-removal',
  'bikini-laser-hair-removal',
  'underarm-laser',
  'laser-pigmentation-removal',
  'laser-tattoo-removal',
  'laser-skin-rejuvenation',
  'laser-scar-treatment',

  // Cosmetic Injectables
  'botox',
  'forehead-botox',
  'crows-feet-botox',
  'bunny-lines-botox',
  'gummy-smile-botox',
  'lip-flip',
  'lip-fillers',
  'cheek-fillers',
  'chin-fillers',
  'jawline-fillers',
  'under-eye-fillers',
  'nasolabial-fold-fillers',
  'thread-lift',

  // Anti-Aging Treatments
  'wrinkle-treatment',
  'fine-line-treatment',
  'collagen-induction-therapy',
  'microneedling',
  'dermapen-treatment',
  'rf-microneedling',

  // Chemical Peels
  'acne-peel',
  'pigmentation-peel',
  'glow-peel',
  'anti-aging-peel',
  'salicylic-peel',
  'glycolic-peel',
  'tca-peel',
  'yellow-peel',
  'pumpkin-peel',
  'cosmelan-peel',

  // Medi Facials
  'hydrafacial',
  'oxygeneo-medifacial',
  'brightening-medifacial',
  'acne-medifacial',
  'anti-aging-medifacial',
  'collagen-medifacial',
  'derma-bright-medifacial',
  'barrier-repair-medifacial',
  'fire-ice-medifacial',
  'glass-glow-medifacial',
  'radiance-reliance-medifacial',
  'korean-glass-medifacial',
  'k-silk-medifacial',
  'exosome-facial',
  '10-step-european-medifacial',

  // Scar Treatments
  'surgical-scar-revision',
  'burn-scar-management',
  'stretch-marks-treatment',
  'keloid-scar-treatment',

  // Mole / Wart / Skin Tag
  'mole-removal',
  'wart-removal',
  'skin-tag-removal',
  'corn-removal',
  'xanthelasma-removal',

  // Nail Treatments
  'fungal-nail-infection',
  'ingrown-nail-treatment',
  'brittle-nails-treatment',
  'nail-psoriasis',
  'nail-pigmentation',

  // Pediatric Dermatology
  'childhood-eczema',
  'childhood-acne',
  'birthmarks-evaluation-removal',
  'molluscum-contagiosum',
  'warts-in-children',

  // STD & Intimate Skin Care
  'genital-warts-removal',
  'intimate-fungal-infection',
  'pigmentation-around-intimate-areas',
  'excessive-sweating-hyperhidrosis',
  'razor-bumps-pseudofolliculitis-barbae',
];

const TREATMENT_SLUGS = BASE_TREATMENT_SLUGS.map(
  (slug) => `best-${slug}-in-varanasi-by-dr-megha-pundir-singh`
);

module.exports = TREATMENT_SLUGS;
