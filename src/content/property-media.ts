import asset0 from "@/assets/space-h02.jpg.asset.json";
import asset1 from "@/assets/space-h04.jpg.asset.json";
import asset2 from "@/assets/space-h38.jpg.asset.json";
import asset3 from "@/assets/space-h16.jpg.asset.json";
import asset4 from "@/assets/space-va_piso.jpg.asset.json";
import asset5 from "@/assets/space-mu_piso.jpg.asset.json";
import asset6 from "@/assets/space-a_va.jpg.asset.json";
import asset7 from "@/assets/space-a_mu.jpg.asset.json";
import asset8 from "@/assets/space-plano3d.jpg.asset.json";
import asset9 from "@/assets/space-plano3d.mp4.asset.json";
import asset10 from "@/assets/space-salon.jpg.asset.json";
export const propertyMedia = {
  rooms: [asset0.url, asset1.url, asset2.url, asset3.url],
  comparisons: [
    [asset4.url, asset5.url],
    [asset6.url, asset7.url],
  ],
  modelCover: asset8.url,
  modelVideo: asset9.url,
  render: asset10.url,
} as const;
