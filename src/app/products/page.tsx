import type { Metadata } from 'next';
import { OtherEquipment } from '@/components/product/OtherEquipment';
import { ProductsExplorer } from '@/components/product/ProductsExplorer';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Distribution, power, furnace-duty, dry type, auto, rolling mill, earthing, isolation, lighting and saltbath furnace transformers, turnkey substations up to 132 kV, plus CT & PT, VCB and bus duct.',
};

/**
 * One page for every product line; the hash picks the product (/products#power).
 * Other equipment (CT & PT, VCB, Bus duct) sits below the explorer as enquiry cards.
 */
export default function ProductsPage() {
  return (
    <>
      <ProductsExplorer />
      <OtherEquipment />
    </>
  );
}
