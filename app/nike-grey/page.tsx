import JacketShowcase from "@/components/JacketShowcase";
import SizeGuide from "@/components/SizeGuide";
import { supabase } from "@/lib/supabase";

export const revalidate = 3600;

export const metadata = {
  title: "Nike Air Max Grey Ensemble — NOVA",
  description: "Matching grey Nike Air Max hoodie and sweatpants. Comfortable and stylish for everyday wear.",
};

export default async function NikeGreyPage() {
  const { data } = await supabase
    .from('store_settings')
    .select('single_price, bundle_price, zone_0_price, zone_1_price, zone_2_price, zone_3_price, zone_4_price, zone_5_price')
    .eq('id', 1)
    .single();

  const initialSinglePrice = data?.single_price ?? 5400;
  const initialBundlePrice = data?.bundle_price ?? 8200;
  const initialZonePrices = {
    0: data?.zone_0_price ?? 590,
    1: data?.zone_1_price ?? 700,
    2: data?.zone_2_price ?? 900,
    3: data?.zone_3_price ?? 950,
    4: data?.zone_4_price ?? 1050,
    5: data?.zone_5_price ?? 1600,
  };

  return (
    <main className="min-h-screen">
      <JacketShowcase
        initialSinglePrice={initialSinglePrice}
        initialBundlePrice={initialBundlePrice}
        initialZonePrices={initialZonePrices}
        initialIndex={1} // Selects the Nike Grey item from the jackets array
      />
      <SizeGuide />
    </main>
  );
}
