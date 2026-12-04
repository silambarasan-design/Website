import { useSearchParams } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { ContactSection } from '../components/ContactSection';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type');
  const productParam = searchParams.get('product') || '';

  const enquiryType: 'Wholesale' | 'Retail' | 'General' =
    typeParam === 'Retail' || typeParam === 'General' || typeParam === 'Wholesale'
      ? typeParam
      : 'Wholesale';

  return (
    <>
      <SeoHead
        title="Contact Us & Get a Quote | Lakshmi Herbals"
        description="Contact Lakshmi Herbals for wholesale herbal pricing, bulk ingredient enquiries, and retail purchases. Phone: 8778544981, Email: lakshmiherbals72@gmail.com."
      />

      <PageHero
        eyebrow="Contact Lakshmi Herbals"
        title="Enquiries, Quotes & Direct Support"
        description="Connect with us for wholesale orders, retail product enquiries, and raw herbal material sourcing."
        breadcrumb="Contact Us"
      />

      <ContactSection defaultEnquiryType={enquiryType} defaultProduct={productParam} />
    </>
  );
}
