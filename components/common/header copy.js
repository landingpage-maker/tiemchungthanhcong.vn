export default function Header(targetId = "header") {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = `
<header class="w-full shadow-sm">

  <!-- Top Info Bar -->
  <div class="bg-brand-blue text-white text-sm">
    <div class="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
      <span class="font-medium">
        Trung tâm tiêm chủng vắc xin Thành Công
      </span>
      <div class="hidden md:flex items-center gap-6">
        <span>Hotline: 1900 1234</span>
        <span>Giờ làm việc: 7:30 - 18:00</span>
      </div>
    </div>
  </div>

  <!-- Main Header -->
  <div class="bg-white">
    <div class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

      <!-- Logo -->
      <a href="/" class="flex items-center gap-3">
        <img src="/images/logo.png" alt="Logo" class="w-12 h-12 object-contain">
        <div class="leading-tight">
          <span class="block text-brand-blue font-semibold text-lg uppercase">
            Tiêm chủng
          </span>
          <span class="block text-brand-blue font-bold text-2xl uppercase tracking-wide">
            Thành Công
          </span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden lg:flex items-center gap-8 font-semibold text-brand-blue uppercase text-sm">
        <a href="#" class="relative group">
          Bơi thủy liệu
          <span class="absolute left-0 -bottom-1 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
        </a>

        <a href="#" class="relative group">
          Tiêm chủng trẻ em
          <span class="absolute left-0 -bottom-1 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
        </a>

        <a href="#" class="relative group">
          Tiêm chủng mẹ bầu
          <span class="absolute left-0 -bottom-1 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
        </a>

        <a href="#" class="relative group text-center max-w-xs">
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

  <!-- Mobile Menu -->
  <div id="mobile-menu"
       class="hidden lg:hidden bg-white border-t border-gray-100">
    <div class="px-6 py-4 flex flex-col gap-4 font-semibold text-brand-blue uppercase text-sm">
      <a href="#" class="hover:text-brand-orange transition">Bơi thủy liệu</a>
      <a href="#" class="hover:text-brand-orange transition">Tiêm chủng trẻ em</a>
      <a href="#" class="hover:text-brand-orange transition">Tiêm chủng mẹ bầu</a>
      <a href="#" class="hover:text-brand-orange transition">Người trưởng thành</a>

      <a href="#"
         class="mt-2 text-center bg-brand-orange text-white px-4 py-2 rounded-full">
         Đặt lịch tiêm
      </a>
    </div>
  </div>

</header>
  `;
}