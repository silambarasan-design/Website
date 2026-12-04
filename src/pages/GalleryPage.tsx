import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { GallerySection } from '../components/GallerySection';
import { ContactSection } from '../components/ContactSection';

export function GalleryPage() {
  return (
    <>
      <SeoHead
        title="Botanical & Product Gallery | Lakshmi Herbals"
        description="View herbal product photographs, raw botanical materials, packaging displays, and wholesale supply activities at Lakshmi Herbals."
      />

      <PageHero
        eyebrow="Photo Gallery"
        title="Inside Lakshmi Herbals"
        description="Explore photographs of our fresh herbs, raw herbal materials, finely milled powders, retail displays, and wholesale stock."
        breadcrumb="Gallery"
      />

      <GallerySection showInstagramBanner />
      <ContactSection defaultEnquiryType="General" />
    </>
  );
}
