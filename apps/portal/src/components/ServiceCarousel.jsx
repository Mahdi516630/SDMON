import { useEffect, useMemo, useState } from 'react';
import { ImageCarousel, ImageCarouselCanvas } from '../../../../uicapsule/carousel-3d/carousel-3d.tsx';

const FALLBACK_SERVICES = [
  { name: 'Site web vitrine', subtitle: 'Business / Présentation', priceLabel: '115 000 FDJ', description: 'Présence web responsive, design moderne et SEO de base.', color: '#1769E0' },
  { name: 'Site e-commerce', subtitle: 'Boutique en ligne', priceLabel: '230 000 FDJ', description: 'Catalogue produits, commandes et parcours de paiement.', color: '#19A56F' },
  { name: 'Application web sur mesure', subtitle: 'Gestion / Dashboard / Métier', priceLabel: '390 000 FDJ', description: 'Applications métier, API et automatisation des processus.', color: '#2877D8' },
  { name: 'Maintenance & support', subtitle: 'Applications / Serveurs / Sites', priceLabel: '10 000 FDJ/mois', description: 'Mises à jour, sauvegardes et assistance technique.', color: '#22A06B' },
  { name: 'SEO & optimisation performance', subtitle: 'Visibilité / Vitesse', priceLabel: '18 000 FDJ', description: 'Amélioration de la visibilité et des performances web.', color: '#2587B9' },
  { name: 'Dépannage informatique', subtitle: 'Particuliers / Entreprises', priceLabel: '6 000 FDJ', description: 'Diagnostic, dépannage et maintenance informatique.', color: '#48A86B' },
];

const escapeXml = (value) => String(value ?? '').replace(/[<>&"']/g, (char) => ({
  '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
}[char]));

const formatPrice = (service) => {
  if (service.priceLabel) return service.priceLabel;
  const amount = service.default_unit_price ?? service.unit_price ?? service.unitPrice;
  if (amount == null || amount === '') return 'Sur devis';
  const currency = String(service.currency || 'DJF').toUpperCase();
  const formatted = new Intl.NumberFormat('fr-DJ', { maximumFractionDigits: 0 }).format(Number(amount));
  return currency === 'DJF' ? `${formatted} FDJ` : `${formatted} ${currency}`;
};

const makeServiceArtwork = (service, index) => {
  const title = String(service.name_fr || service.nameFr || service.name || service.code || 'Solution SDMON');
  const subtitle = String(service.subtitle || service.unit || 'Solution technologique');
  const price = formatPrice(service);
  const color = service.color || ['#1769E0', '#19A56F', '#2877D8', '#22A06B', '#2587B9', '#48A86B'][index % 6];
  const titleWords = title.split(/\s+/);
  const firstLine = titleWords.slice(0, Math.max(1, Math.ceil(titleWords.length / 2))).join(' ');
  const secondLine = titleWords.slice(Math.max(1, Math.ceil(titleWords.length / 2))).join(' ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="960" viewBox="0 0 540 960">
    <defs><linearGradient id="bg${index}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0A1930"/><stop offset="1" stop-color="#102B4A"/></linearGradient><linearGradient id="glow${index}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="#21C9C2"/></linearGradient></defs>
    <rect width="540" height="960" rx="36" fill="url(#bg${index})"/>
    <circle cx="430" cy="180" r="180" fill="${color}" opacity=".12"/><circle cx="95" cy="740" r="170" fill="#20C99A" opacity=".08"/>
    <path d="M65 230H475M65 245H320" stroke="#315276" stroke-width="2" opacity=".55"/>
    <rect x="65" y="95" width="82" height="82" rx="22" fill="url(#glow${index})" opacity=".95"/>
    <path d="M88 137h36m-18-18v36" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <g fill="none" stroke="url(#glow${index})" stroke-width="5" opacity=".9"><rect x="105" y="330" width="330" height="230" rx="22"/><path d="M140 385h260M140 430h150M140 475h220"/><circle cx="360" cy="475" r="24"/><path d="M345 475l11 11 21-24"/></g>
    <text x="65" y="650" fill="#8CA8C7" font-family="Arial,sans-serif" font-size="20" letter-spacing="5">SDMON / SOLUTIONS</text>
    <text x="65" y="715" fill="#fff" font-family="Arial,sans-serif" font-size="38" font-weight="700">${escapeXml(firstLine)}</text>
    ${secondLine ? `<text x="65" y="763" fill="#fff" font-family="Arial,sans-serif" font-size="38" font-weight="700">${escapeXml(secondLine)}</text>` : ''}
    <text x="65" y="820" fill="#AFC2D9" font-family="Arial,sans-serif" font-size="22">${escapeXml(subtitle.slice(0, 42))}</text>
    <text x="65" y="890" fill="${color}" font-family="Arial,sans-serif" font-size="26" font-weight="700">${escapeXml(price)}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export default function ServiceCarousel({ services = [], onBrowseServices }) {
  const [gpuReady, setGpuReady] = useState(null);
  const catalogue = useMemo(() => {
    const liveServices = Array.isArray(services) ? services.filter((service) => service && (service.name_fr || service.nameFr || service.name)) : [];
    return liveServices.length ? liveServices : FALLBACK_SERVICES;
  }, [services]);
  const images = useMemo(() => catalogue.map(makeServiceArtwork), [catalogue]);

  useEffect(() => {
    let mounted = true;
    const checkWebGPU = async () => {
      try {
        const gpu = navigator.gpu;
        if (!gpu?.requestAdapter) {
          if (mounted) setGpuReady(false);
          return;
        }
        const adapter = await gpu.requestAdapter();
        if (mounted) setGpuReady(Boolean(adapter));
      } catch {
        if (mounted) setGpuReady(false);
      }
    };
    checkWebGPU();
    return () => { mounted = false; };
  }, []);

  return (
    <section className="service-showcase-panel" aria-labelledby="service-showcase-title">
      <div className="service-showcase-heading">
        <div>
          <p className="service-showcase-eyebrow">L'ÉCOSYSTÈME SDMON</p>
          <h2 id="service-showcase-title">Nos solutions, en mouvement.</h2>
          <p>Explorez le catalogue de services SDMON. Faites glisser ou utilisez la molette pour parcourir les cartes.</p>
        </div>
        <span className="service-showcase-count">{catalogue.length.toString().padStart(2, '0')} SOLUTIONS</span>
      </div>

      {gpuReady === true ? (
        <div className="service-carousel-stage">
          <ImageCarouselCanvas backgroundColor="#071426" className="service-carousel-canvas">
            <ImageCarousel
              images={images}
              radius={5}
              imageWidth={3}
              cornerRadius={0.15}
              bendAmount={0.1}
              centerOpacity={1}
              adjacentOpacity={0.78}
              farOpacity={0.32}
              friction={0.95}
              enableSnapping
              autorotate
              autorotateSpeed={0.02}
            />
          </ImageCarouselCanvas>
          <p className="service-carousel-hint">FAITES GLISSER · DÉFILEZ · EXPLOREZ</p>
        </div>
      ) : gpuReady === false ? (
        <div className="service-showcase-fallback" aria-label="Catalogue des services SDMON">
          {catalogue.map((service, index) => (
            <article className="service-showcase-card" key={service.id || service.code || service.name_fr || service.name || index}>
              <span className="service-showcase-card-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{service.name_fr || service.nameFr || service.name || service.code}</h3>
              <p>{service.description_fr || service.description || service.subtitle || 'Solution technologique SDMON.'}</p>
              <strong>{formatPrice(service)}</strong>
            </article>
          ))}
        </div>
      ) : (
        <div className="service-carousel-loading" role="status">Préparation de l'expérience 3D…</div>
      )}

      <div className="service-showcase-footer">
        <span>Catalogue connecté aux services SDMON. Les tarifs affichés proviennent du catalogue public lorsque la base ne fournit pas encore de services.</span>
        <button type="button" onClick={onBrowseServices}>Consulter le catalogue <span aria-hidden="true">→</span></button>
      </div>
    </section>
  );
}
