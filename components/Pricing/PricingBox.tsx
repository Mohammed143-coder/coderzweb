import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

const PricingBox = (props: {
  price: string;
  packageName: string;
  subtitle: string;
  children: React.ReactNode;
  isFeatured?: boolean;
  discountCode?: string;
  serviceCategory?: string;
}) => {
  const {
    price,
    packageName,
    subtitle,
    children,
    isFeatured,
    discountCode = "CW/5%OFF",
    serviceCategory = "Services",
  } = props;

  const priceMatch = price.match(/^([\d,]+)(?:\s*\/\s*month)?(.*)$/i);
  const basePrice = priceMatch ? `${priceMatch[1]}${priceMatch[2]}` : price;
  const markup =
    serviceCategory === "Official WhatsApp API"
      ? 300
      : serviceCategory === "SEO"
        ? 2000
        : 5000;
  const actualPrice = priceMatch
    ? `${(Number(priceMatch[1].replace(/,/g, "")) + markup).toLocaleString("en-IN")}${priceMatch[2]}`
    : null;

  const whatsappMessage = `Hi CoderzWeb Team! I would like to unlock a 5% discount on the *${serviceCategory} - ${packageName} Package* (₹${price}).\n\n Coupon Code: *${discountCode}*\n\nPlease share more details and help me get started! `;

  const whatsappUrl = `https://wa.me/918072770837?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="group relative h-full flex flex-col">
      {/* Animated Border Beam for Featured */}
      {isFeatured && (
        <div className="absolute -inset-[2px] z-0 overflow-hidden rounded-[26px]">
          <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#4A6CF7_0%,#A2B2FB_50%,#4A6CF7_100%)]" />
        </div>
      )}

      {/* Glow Effect */}
      <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-primary/20 to-purple-500/20 opacity-0 blur transition duration-500 group-hover:opacity-100" />
      
      <div className={`relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 p-8 md:p-10 ${
        isFeatured 
          ? "border-transparent bg-white dark:bg-[#0F111A] shadow-2xl scale-105 z-20" 
          : "border-gray-100 bg-white dark:border-white/5 dark:bg-[#111322]"
      }`}>
        
        {/* Header SECTION */}
        <div className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <span className={`rounded-lg px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
              isFeatured ? "bg-primary text-white" : "bg-primary/5 text-primary"
            }`}>
              {packageName}
            </span>
            {isFeatured && (
              <span className="text-[10px] font-black uppercase tracking-widest text-primary animate-pulse">
                Best Value
              </span>
            )}
          </div>
          
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-black dark:text-white">₹</span>
              <span className="text-3xl lg:text-5xl font-bold tracking-tighter text-black dark:text-white">
                {basePrice}
              </span>
              {priceMatch && serviceCategory !== "Web Architecture" && (
                <span className="ml-1 text-sm md:text-base font-semibold text-gray-500 dark:text-gray-400">
                  / month
                </span>
              )}
            </div>
            {actualPrice && (
              <div className="flex items-baseline gap-1 text-gray-400 dark:text-gray-500 line-through decoration-dashed decoration-2">
                <span className="text-base font-bold">₹</span>
                <span className="text-2xl md:text-3xl font-bold tracking-tighter">
                  {actualPrice}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* SUBTITLE */}
        <p className="mb-10 text-base font-medium leading-relaxed text-gray-500 dark:text-gray-400">
          {subtitle}
        </p>

        {/* CTA BUTTON */}
        <Link
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`mb-10 flex h-14 items-center justify-center gap-2.5 rounded-2xl text-base font-bold transition-all duration-300 hover:scale-105 active:scale-95 ${
            isFeatured
              ? "bg-primary text-white shadow-[0_0_40px_-10px_rgba(74,108,247,0.5)]"
              : "bg-gray-50 text-black hover:bg-gray-100 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          }`}
        >
          {/* <FaWhatsapp className="text-xl text-[#25D366] transition-transform duration-300 group-hover:scale-110" /> */}
          <span>Unlock Discount</span>
        </Link>

        {/* FEATURE LIST */}
        <div className="flex-1 space-y-4">
          <div className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">
            What&apos;s Included
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default PricingBox;

