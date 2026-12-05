import Image from "next/image";
import { BlurFade } from "@/components/landing/blur-fade";
import { seedImages } from "@/lib/content/promo-images";

export function TrustInternet() {
  return (
    <section
      id="tin-tuong"
      className="border-t border-line bg-white py-12 sm:py-16"
    >
      <div className="mx-auto grid w-full max-w-[1264px] items-center gap-8 px-5 md:grid-cols-2 md:gap-12 md:px-12 lg:gap-16">
        <BlurFade>
          <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden md:max-w-none">
            <Image
              src={seedImages.whyTrustDevices}
              alt="Thiết bị giải trí và làm việc trên Internet Viettel"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain object-center"
            />
          </div>
        </BlurFade>

        <BlurFade delay={0.08}>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-[2rem] lg:leading-snug">
            Điều gì khiến khách hàng luôn tin tưởng và sử dụng Internet Viettel?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
            Tốc độ truy cập internet cao và ổn định. Sở hữu hơn 365.000 km cáp
            quang và nhiều đường truyền cáp quang kết nối quốc tế trên biển và
            đất liền, đảm bảo tốt nhất dịch vụ cho Khách hàng. Áp dụng các công
            nghệ tiên tiến nhất nhằm mang lại trải nghiệm tối đa cho Khách hàng
            trong quá trình sử dụng dịch vụ (mesh wifi, xGSPON, Camera AI...)
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
