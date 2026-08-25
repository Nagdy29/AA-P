import {
  FiInstagram,
  FiHeart,
} from "react-icons/fi";

function Footer() {
  return (
    <footer className="bg-[#30262b] px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#d9a5b5] to-[#8f5d70] font-extrabold">
                AA
              </div>

              <div>
                <h3 className="font-bold">
                  أماني عبدالرحمن
                </h3>

                <p className="text-[9px] tracking-[2px] text-white/40">
                  FASHION & ACCESSORIES
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
              متجر أماني عبدالرحمن للملابس
              والشنط والإكسسوارات.
            </p>
          </div>

          <div>
            <h3 className="font-bold">
              روابط سريعة
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/50">
              <a href="/">
                الرئيسية
              </a>

              <a href="/products">
                المنتجات
              </a>

              <a href="/cart">
                السلة
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">
              تابعينا
            </h3>

            <button className="mt-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-[#a9677b]">
              <FiInstagram />
            </button>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/35">
          © {new Date().getFullYear()} AA
          - أماني عبدالرحمن
          <FiHeart className="mx-1 inline text-[#d99bad]" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;