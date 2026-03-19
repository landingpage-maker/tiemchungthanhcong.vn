export default function Header(targetId = "header") {
  const root = document.getElementById(targetId);
  if (!root) return;

  if (typeof root.__headerCleanup === "function") {
    root.__headerCleanup();
    root.__headerCleanup = undefined;
  }

  root.innerHTML = `
  <header class="w-full hidden md:block sticky top-0 z-50">
    <!-- Top banner -->
    <div class="bg-header-bg py-3 px-4 flex justify-center">
      <div class="bg-brand-blue rounded-b-full px-8 py-2.5 inline-block -mt-3">
        <span class="text-white font-bold uppercase text-3xl tracking-wide whitespace-nowrap p-2">
          Trung tâm tiêm chủng vắc xin thành công
        </span>
      </div>
    </div>

    <!-- Main header: logo + CTA buttons -->
    <div class="max-w-6xl mx-auto bg-header-bg py-4 flex flex-wrap items-center justify-between gap-4">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-3">
        <!-- Logo chữ V cách điệu -->
        <img src="/images/logo.png" class="w-12 h-12" />
        <div class="leading-tight">
          <span class="block text-brand-blue font-semibold text-xl text-center uppercase">Tiêm chủng</span>
          <span class="block text-brand-blue font-bold text-2xl uppercase">Thành công</span>
        </div>
      </a>

      <!-- CTA buttons -->
      <div class="bg-brand-blue flex flex-wrap items-center gap-3 rounded-full">
        <a href="tiem-chung-nguoi-lon.html" class="text-white px-5 py-2.5 font-semibold text-xl whitespace-nowrap hover:opacity-90 transition">
          Tiêm chủng Trẻ em và Người lớn
        </a>
        <a href="dang-ki-kham.html" class="bg-brand-orange text-white rounded-full px-5 py-2.5 font-semibold text-xl flex items-center gap-2 whitespace-nowrap hover:opacity-90 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
          Đặt lịch tiêm chủng
        </a>
      </div>
    </div>

    <!-- Bottom nav bar -->
    <nav class="bg-nav-bg py-3 px-6">
      <ul class="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-brand-blue font-bold uppercase text-sm">
        <li><a href="boi-thuy-lieu-baby-float.html" class="hover:underline whitespace-nowrap">Bơi thủy liệu Baby Float</a></li>
        <li><a href="tiem-chung-tre-em.html" class="hover:underline whitespace-nowrap">Tiêm chủng trẻ em</a></li>
        <li>
          <a
            href="goi-vac-xin-cho-tre-tien-hoc-duong.html"
            class="hover:underline whitespace-nowrap"
            >Tiêm chủng tiền học đường</a
          >
        </li>
        <li>
          <a
            href="goi-van-xin-cho-tre-vi-thanh-nien-va-thanh-nien.html"
            class="hover:underline whitespace-nowrap"
            >Tiêm chủng thanh thiếu niên</a
          >
        </li>
        <li><a href="tiem-chung-me-bau.html" class="hover:underline whitespace-nowrap">Tiêm chủng mẹ bầu</a></li>
        <li><a href="tiem-chung-nguoi-lon.html" class="hover:underline text-center max-w-xs">Tiêm chủng cho người trưởng thành - Người cao tuổi - Người có bệnh nền</a></li>
      </ul>
    </nav>
  </header>
  <header class="w-full shadow-sm block md:hidden fixed top-0 z-[1000]">


  <!-- Main Header -->
  <div class="bg-white">
    <div class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

      <!-- Logo -->
      <a href="/" class="flex items-center gap-3">
        <img src="/images/logo.png" alt="Logo" class="w-12 h-12 object-contain">
        <div class="leading-tight">
          <span class="block text-brand-blue font-semibold text-base uppercase">
            Tiêm chủng
          </span>
          <span class="block text-brand-blue font-bold text-xl uppercase tracking-wide">
            Thành Công
          </span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden lg:flex items-center gap-8 font-semibold text-brand-blue uppercase text-sm">
        <a href="boi-thuy-lieu-baby-float.html" class="relative group">
          Bơi thủy liệu
          <span class="absolute left-0 -bottom-1 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
        </a>

        <a href="tiem-chung-tre-em.html" class="relative group">
          Tiêm chủng trẻ em
          <span class="absolute left-0 -bottom-1 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
        </a>

        <a href="tiem-chung-me-bau.html" class="relative group">
          Tiêm chủng mẹ bầu
          <span class="absolute left-0 -bottom-1 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
        </a>

        <a href="tiem-chung-nguoi-lon.html" class="relative group text-center max-w-xs">
          Người trưởng thành
          <span class="absolute left-0 -bottom-1 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
        </a>
      </nav>

      <!-- CTA + Mobile Button -->
      <div class="flex items-center gap-4">

        <!-- CTA -->
        <a href="#"
           class="hidden md:inline-flex items-center gap-2 bg-brand-orange text-white px-5 py-2.5 rounded-full font-semibold hover:opacity-90 transition">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
          Đặt lịch tiêm
        </a>

        <!-- Mobile Menu Button -->
        <button id="menu-btn" class="lg:hidden text-brand-blue focus:outline-none">
          <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>

      </div>

    </div>
  </div>

  <!-- Mobile Menu Popup -->
  <div id="mobile-menu"
       class="hidden lg:hidden fixed inset-0 z-[60]"
       role="dialog"
       aria-modal="true"
       aria-hidden="true">
    <div id="mobile-menu-backdrop" class="absolute inset-0 bg-black/50"></div>
    <div class="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl">
      <div class="px-6 py-5 flex items-center justify-between border-b border-gray-100">
        <span class="font-bold text-brand-blue uppercase tracking-wide">Menu</span>
        <button id="menu-close-btn" class="p-2 -mr-2 text-brand-blue hover:opacity-80" aria-label="Đóng menu">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <div class="px-6 py-5 flex flex-col gap-4 font-semibold text-brand-blue uppercase text-sm">
        <a href="boi-thuy-lieu-baby-float.html" class="hover:text-brand-orange transition">Bơi thủy liệu</a>
        <a href="tiem-chung-tre-em.html" class="hover:text-brand-orange transition">Tiêm chủng trẻ em</a>
        <a
          href="goi-vac-xin-cho-tre-tien-hoc-duong.html"
          class="hover:text-brand-orange transition"
          >Tiêm chủng tiền học đường</a
        >
        <a
          href="goi-van-xin-cho-tre-vi-thanh-nien-va-thanh-nien.html"
          class="hover:text-brand-orange transition"
          >Tiêm chủng thanh thiếu niên</a
        >
        <a href="tiem-chung-me-bau.html" class="hover:text-brand-orange transition">Tiêm chủng mẹ bầu</a>
        <a href="tiem-chung-nguoi-lon.html" class="hover:text-brand-orange transition">Người trưởng thành</a>

        <a href="dang-ki-kham.html"
           class="mt-2 text-center bg-brand-orange text-white px-4 py-2 rounded-full">
           Đặt lịch tiêm
        </a>
      </div>
    </div>
  </div>

</header>
  `;

  const btn = root.querySelector("#menu-btn");
  const menu = root.querySelector("#mobile-menu");
  const closeBtn = root.querySelector("#menu-close-btn");
  const backdrop = root.querySelector("#mobile-menu-backdrop");

  const openMenu = () => {
    if (!menu) return;
    menu.classList.remove("hidden");
    menu.setAttribute("aria-hidden", "false");
    document.body.classList.add("overflow-hidden");
  };

  const closeMenu = () => {
    if (!menu) return;
    menu.classList.add("hidden");
    menu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("overflow-hidden");
  };

  const onBtnClick = () => openMenu();
  const onCloseClick = () => closeMenu();
  const onBackdropClick = () => closeMenu();
  const onKeyDown = (e) => {
    if (e.key === "Escape") closeMenu();
  };

  if (btn && menu) btn.addEventListener("click", onBtnClick);
  if (closeBtn) closeBtn.addEventListener("click", onCloseClick);
  if (backdrop) backdrop.addEventListener("click", onBackdropClick);
  document.addEventListener("keydown", onKeyDown);

  root.__headerCleanup = () => {
    if (btn && menu) btn.removeEventListener("click", onBtnClick);
    if (closeBtn) closeBtn.removeEventListener("click", onCloseClick);
    if (backdrop) backdrop.removeEventListener("click", onBackdropClick);
    document.removeEventListener("keydown", onKeyDown);
    closeMenu();
  };
}
