export default function Gallery(targetId = "gallery") {
  const root = document.getElementById(targetId);
  if (!root) return;

  const images = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32,
  ].map((n) => `/images/2/gallery/${n}.jpg`);

  // Đặt cùng một kích thước cố định cho ảnh (ví dụ: 320x400px)
  // Sử dụng aspect-[4/5] (Tailwind 3+) hoặc h-[400px] w-[320px] nếu không hỗ trợ aspect
  const slides = images
    .map(
      (src) => `
      <div class="swiper-slide">
        <div class="bg-white/5 rounded-xl overflow-hidden shadow-xl ring-1 ring-white/10 flex items-center justify-center" style="height:450px;">
          <img src="${src}" alt="Cơ sở vật chất khu phòng chờ" class="w-full h-full object-cover" style="width:100%; height:100%; object-fit:cover;" />
        </div>
      </div>
  `,
    )
    .join("");

  root.insertAdjacentHTML(
    "beforeend",
    `
  <section id="nail-design" class="bg-sky-100 text-slate-800">
    <div class="py-16 sm:py-20">
      <h2 class="text-xl md:text-3xl font-bold uppercase text-blue-900 tracking-wide text-center">Cơ sở vật chất khu phòng chờ</h2>

      <div class="mt-10 bg-[#22409a] pt-6 pb-6">
        <div class="swiper gift-swiper">
          <div class="swiper-wrapper">
            ${slides}
          </div>
          <!-- Navigation -->
          <div class="swiper-button-prev !text-white"></div>
          <div class="swiper-button-next !text-white"></div>
        </div>
      </div>
    </div>
    <div class="max-w-6xl mx-auto mb-16">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 md:p-0">
        <div class="col-span-1">
          <img class="w-full h-84 rounded-lg" src="/images/2/kds.jpg" />
        </div>
        <div class="col-span-1 text-lg flex flex-col justify-between h-full min-h-[320px]">
          <div class="flex-1 flex flex-col justify-between h-full gap-4">
            <p>🏥 Khu vực chờ tiêm được bố trí rộng rãi, thoáng mát với đầy đủ tiện ích dành cho trẻ và gia đình.</p>
            <p>✨ Không gian luôn sạch sẽ, an toàn, giúp ba mẹ yên tâm chuẩn bị cho bé trước khi vào phòng tiêm.</p>
            <p>🪑 Trẻ được ưu tiên ngồi nghỉ thoải mái, hạn chế lo lắng.</p>
            <p>👩‍⚕️ Đội ngũ điều dưỡng luôn túc trực, sẵn sàng hỗ trợ và hướng dẫn chi tiết trong suốt thời gian chờ.</p>
          </div>
        </div>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-center mb-12 md:mb-20">
      <a
        href="dang-ki-kham.html"
        class="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-sky-400 text-white font-semibold text-base md:text-xl shadow-lg hover:from-sky-700 hover:to-blue-500 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-sky-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v6m8-6v6m-4-6v10m-6 4h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
        Đăng ký đặt lịch & tiêm chủng
      </a>
    </div>
  </section>
  `,
  );

  // init Swiper once appended
  // eslint-disable-next-line no-undef
  const swiper = new Swiper(".gift-swiper", {
    slidesPerView: 1.2,
    spaceBetween: 20,
    centeredSlides: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      640: { slidesPerView: 1.8, spaceBetween: 22 },
      768: { slidesPerView: 2.4, spaceBetween: 24 },
      1024: { slidesPerView: 3.2, spaceBetween: 28 },
      1280: { slidesPerView: 3.6, spaceBetween: 32 },
    },
  });
}
