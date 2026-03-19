const facilities = [
  {
    title: "Cơ sở 1",
    address: "Số nhà 355, Đại lộ Trần Hưng Đạo, P. Cam Đường, Lào Cai",
    images: [
      "/images/1/1/1-1.jpg",
      "/images/1/1/1-2.jpg",
      "/images/1/1/1-3.jpg",
      "/images/1/1/1-4.jpg",
      "/images/1/1/1-5.jpg",
      "/images/1/1/1-6.jpg",
      "/images/1/1/1-7.jpg",
      "/images/1/1/1-8.jpg",
      "/images/1/1/1-9.jpg",
      "/images/1/1/1-10.jpg",
      "/images/1/1/1-11.jpg",
      "/images/1/1/1-12.jpg",
      "/images/1/1/1-13.jpg",
      "/images/1/1/1-14.jpg",
      "/images/1/1/1-15.jpg",
      "/images/1/1/1-16.jpg",
      "/images/1/1/1-17.jpg",
      "/images/1/1/1-18.jpg",
      "/images/1/1/1-19.jpg",
      "/images/1/1/1-20.jpg",
      "/images/1/1/1-21.jpg",
      "/images/1/1/1-22.jpg",
      "/images/1/1/1-23.jpg",
      "/images/1/1/1-24.jpg",
      "/images/1/1/1-25.jpg",
      "/images/1/1/1-26.jpg",
      "/images/1/1/1-27.jpg",
      "/images/1/1/1-28.jpg",
      "/images/1/1/1-29.jpg",
      "/images/1/1/1-30.jpg",
    ],
  },
  {
    title: "Cơ sở 2",
    address: "181 Cách Mạng Tháng Tám, Xã Bảo Thắng, Lào Cai",
    images: [
      "/images/1/2/2-1.jpg",
      "/images/1/2/2-2.jpg",
      "/images/1/2/2-3.jpg",
      "/images/1/2/2-4.jpg",
      "/images/1/2/2-5.jpg",
      "/images/1/2/2-6.jpg",
      "/images/1/2/2-7.jpg",
      "/images/1/2/2-8.jpg",
      "/images/1/2/2-9.jpg",
    ],
  },
  {
    title: "Cơ sở 3",
    address: "14 Lê Quý Đôn, P. Lào Cai (CIC)",
    images: [
      "/images/1/3/3-1.jpg",
      "/images/1/3/3-2.jpg",
      "/images/1/3/3-3.jpg",
      "/images/1/3/3-4.jpg",
      "/images/1/3/3-5.jpg",
      "/images/1/3/3-6.jpg",
      "/images/1/3/3-7.jpg",
      "/images/1/3/3-8.jpg",
      "/images/1/3/3-9.jpg",
      "/images/1/3/3-10.jpg",
      "/images/1/3/3-11.jpg",
      "/images/1/3/3-12.jpg",
      "/images/1/3/3-13.jpg",
      "/images/1/3/3-14.jpg",
      "/images/1/3/3-15.jpg",
      "/images/1/3/3-16.jpg",
      "/images/1/3/3-17.jpg",
      "/images/1/3/3-18.jpg",
      "/images/1/3/3-19.jpg",
    ],
  },
];

const iconCalendar = `<svg class="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/></svg>`;

export default function InfrastructureSystem(
  targetId = "infrastructure-system",
) {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = `
    <section class="bg-sky-50 py-12 md:py-16">
      <div class="">
        <h2 class="text-brand-blue text-xl md:text-3xl font-bold text-center mb-10 md:mb-12">
          HỆ THỐNG CƠ SỞ CỦA TRUNG TÂM
        </h2>

        <div class="space-y-10 md:space-y-12">
          ${facilities
            .map(
              (facility) => `
          <div>
            <h3 class="text-blue-900 text-base md:text-lg font-bold mb-4 bg-sky-200 p-3 rounded-r-full max-w-5xl">
              <div class="md:text-2xl ml-4 md:ml-44">
                ${facility.title}: ${facility.address}
              </div>
            </h3>
            <div class="max-w-[1620px] mx-auto px-2 md:px-0">
              <div class="facility-swiper-container relative flex items-center gap-3 md:gap-4">
                <div
                  class="swiper-button-prev !text-blue-900 absolute left-2 top-1/2 -translate-y-1/2 z-10 md:static md:left-auto md:top-auto md:translate-y-0"
                ></div>
                <div class="swiper facility-swiper flex-1">
                  <div class="swiper-wrapper">
                    ${facility.images
                      .map(
                        (src, i) => `
                    <div class="swiper-slide">
                      <div class="bg-white rounded-xl overflow-hidden shadow-lg ring-1 ring-slate-200" style="height: 320px;">
                        <img
                          src="${src}"
                          alt="${facility.title} - Ảnh ${i + 1}"
                          class="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    `,
                      )
                      .join("")}
                  </div>
                </div>
                <div
                  class="swiper-button-next !text-blue-900 absolute right-2 top-1/2 -translate-y-1/2 z-10 md:static md:right-auto md:top-auto md:translate-y-0"
                ></div>
              </div>
            </div>
          </div>
          `,
            )
            .join("")}
        </div>

        <div class="mt-12 md:mt-14 flex justify-center">
          <a
            href="dang-ki-kham.html"
            class="inline-flex items-center gap-2 bg-brand-orange text-white font-semibold px-6 py-3 md:px-8 md:py-4 rounded-full hover:opacity-90 transition-opacity"
          >
            ${iconCalendar}
            <span>Đặt lịch tiêm chủng</span>
          </a>
        </div>
      </div>
    </section>
  `;

  // Khởi tạo Swiper cho từng cơ sở sau khi đã render HTML
  const containers = document.querySelectorAll(".facility-swiper-container");
  containers.forEach((container) => {
    const el = container.querySelector(".facility-swiper");
    // eslint-disable-next-line no-undef
    new Swiper(el, {
      slidesPerView: 1.2,
      spaceBetween: 16,
      centeredSlides: true,
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: container.querySelector(".swiper-button-next"),
        prevEl: container.querySelector(".swiper-button-prev"),
      },
      breakpoints: {
        640: { slidesPerView: 1.8, spaceBetween: 22 },
        768: { slidesPerView: 2.4, spaceBetween: 24 },
        1024: { slidesPerView: 3.2, spaceBetween: 28 },
        1280: { slidesPerView: 3.6, spaceBetween: 32 },
      },
    });
  });
}
