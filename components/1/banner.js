export default function Banner(targetId = "banner") {
  const root = document.getElementById(targetId);
  const iconCalendar = `<svg class="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/></svg>`;

  if (!root) return;
  root.innerHTML = `
    <div>
      <img src="/images/1/banner.jpg" alt="Banner" />
    </div>
    <section class="w-full bg-sky-100 mt-3 md:-mt-12">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 text-center">
          <!-- Card 1 -->
          <div class="flex flex-col rounded-3xl overflow-hidden shadow-lg bg-white">
            <!-- Header -->
            <a href="#" target="_blank" class="bg-white text-blue px-6 py-1 flex items-center gap-3 justify-center text-center no-underline">
              <div
                class="w-10 h-10 flex items-center justify-center bg-white/20 rounded-full"
              >
                <img src="/images/1/facebook.png" class="h-7 md:h-8" />
              </div>
              <h3 class="font-semibold text-sm md:text-lg text-center m-0">
                Liên hệ CSKH Facebook
              </h3>
            </a>

            <!-- Content -->
            <div
              class="bg-brand-blue text-white px-3 md:px-6 py-2 md:py-3 text-xs md:text-sm leading-relaxed rounded-3xl text-center"
            >
              Bác sĩ của trung tâm sẽ giải đáp <br />
              câu hỏi của bạn qua Fanpage Facebook
            </div>
          </div>

          <!-- Card 2 -->
          <div class="flex flex-col rounded-3xl overflow-hidden shadow-lg bg-white">
            <a href="https://zalo.me/3467219771247022682" target="_blank" class="bg-white text-blue px-6 py-1 flex items-center gap-3 justify-center text-center no-underline">
              <div
                class="w-10 h-10 flex items-center justify-center bg-white/20 rounded-full"
              >
                <img src="/images/1/zalo.png" class="h-7 md:h-8" />
              </div>
              <h3 class="font-semibold text-sm md:text-lg text-center m-0">
                Liên hệ CSKH Zalo OA
              </h3>
            </a>

            <div
              class="bg-brand-blue text-white px-3 md:px-6 py-2 md:py-3 text-xs md:text-sm leading-relaxed rounded-3xl text-center"
            >
              Bác sĩ của trung tâm sẽ giải đáp <br />
              câu hỏi của bạn qua Zalo Official Account
            </div>
          </div>

          <!-- Card 3 -->
          <div class="flex flex-col rounded-3xl overflow-hidden shadow-lg bg-white">
            <a href="tel:0378229859" class="bg-white text-blue px-6 py-1 flex items-center gap-3 justify-center text-center no-underline">
              <div
                class="w-10 h-10 flex items-center justify-center bg-white/20 rounded-full"
              >
                <img src="/images/1/phone.jpg" class="h-7 md:h-8" />
              </div>
              <h3 class="font-semibold text-sm md:text-lg text-center m-0">
                Liên hệ CSKH qua tổng đài
              </h3>
            </a>

            <div
              class="bg-brand-blue text-white px-3 md:px-6 py-2 md:py-3 text-xs md:text-sm leading-relaxed rounded-3xl text-center"
            >
              Tổng đài viên của trung tâm <br />
              sẽ giải đáp các câu hỏi của bạn
            </div>
          </div>
          <div class="block md:hidden flex rounded-3xl overflow-hidden shadow-lg bg-brand-orange justify-center mt-3">
          <a
            href="dang-ki-kham.html"
            class="inline-flex items-center gap-2 bg-brand-orange text-white font-semibold px-6 py-3 text-sm rounded-full hover:opacity-90 transition-opacity"
          >
            ${iconCalendar}
            <span>Đặt lịch tiêm chủng ngay</span>
          </a>
          </div>
        </div>
      </div>
    </section>
  `;
}