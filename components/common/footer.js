const iconLocation = `<svg class="w-4 h-4 shrink-0 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>`;
const iconClock = `<svg class="w-4 h-4 shrink-0 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/></svg>`;
const iconPhone = `<svg class="w-4 h-4 shrink-0 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>`;

export default function Footer(targetId = "footer") {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = `
<footer class="bg-white text-brand-blue">
  <div class="max-w-6xl mx-auto px-4 py-8 md:py-10">
    <div class="flex flex-col lg:flex-row gap-8 lg:gap-12">
      <!-- Cột trái: Logo + Chi nhánh -->
      <div class="flex-1 lg:max-w-[65%]">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-16 h-14 flex items-center justify-center text-blue-400">
            <img src="/images/logo.png" class="w-16 h-14" />
          </div>
          <div>
            <div class="font-bold text-lg md:text-xl leading-tight">TIÊM CHỦNG</div>
            <div class="font-bold text-lg md:text-xl leading-tight">THÀNH CÔNG</div>
          </div>
        </div>
        <p class="text-sm font-semibold mb-6">HỆ THỐNG TRUNG TÂM TIÊM CHỦNG THÀNH CÔNG – LÀO CAI</p>

        <!-- Cơ sở 1 -->
        <div class="mb-6">
          <div class="flex gap-2 items-start mb-2">
            ${iconLocation}
            <span class="font-medium">Cơ sở 1:</span>
            <span>355 Đại lộ Trần Hưng Đạo, P. Cam Đường</span>
          </div>
          <div class="ml-6 space-y-1">
            <p class="font-semibold text-sm">Lịch làm việc</p>
            <div class="flex gap-2 items-start">
              ${iconClock}
              <span>Thứ 2 - thứ 6:<br/>Sáng 7h30-11h30<br/>Chiều: 14h-18h</span>
            </div>
            <div class="flex gap-2 items-start">
              ${iconClock}
              <span>Thứ 7, chủ nhật:<br/>Sáng 7h30-11h30<br/>Chiều 14h-17h</span>
            </div>
            <div class="flex gap-2 items-start">
              ${iconPhone}
              <span>037 8229859 - 091 2956618<br/>Hotline bơi thủy liệu: 0862.947.355</span>
            </div>
          </div>
        </div>

        <!-- Cơ sở 2 -->
        <div class="mb-6">
          <div class="flex gap-2 items-start mb-2">
            ${iconLocation}
            <span class="font-medium">Cơ sở 2:</span>
            <span>181 Cách Mạng Tháng Tám, Xã Bảo Thắng</span>
          </div>
          <div class="ml-6 space-y-1">
            <p class="font-semibold text-sm">Lịch làm việc</p>
            <div class="flex gap-2 items-start">
              ${iconClock}
              <span>Thứ 2 - thứ 6:<br/>Sáng 7h30-11h30<br/>Chiều: 14h-17h30</span>
            </div>
            <div class="flex gap-2 items-start">
              ${iconClock}
              <span>Thứ 7, chủ nhật:<br/>Sáng 7h30-11h30<br/>Chiều 14h-17h</span>
            </div>
            <div class="flex gap-2 items-start">
              ${iconPhone}
              <span>0395.599.109 - 0967.713.699</span>
            </div>
          </div>
        </div>

        <!-- Cơ sở 3 -->
        <div class="mb-0">
          <div class="flex gap-2 items-start mb-2">
            ${iconLocation}
            <span class="font-medium">Cơ sở 3:</span>
            <span>14 Lê Quý Đôn, P. Lào Cai (CIC)</span>
          </div>
          <div class="ml-6 space-y-1">
            <p class="font-semibold text-sm">Lịch làm việc</p>
            <div class="flex gap-2 items-start">
              ${iconClock}
              <span>Thứ 2 - thứ 6:<br/>Sáng 7h30-11h30<br/>Chiều: 14h-18h</span>
            </div>
            <div class="flex gap-2 items-start">
              ${iconClock}
              <span>Thứ 7, chủ nhật:<br/>Sáng 7h30-11h30<br/>Chiều 14h-17h</span>
            </div>
            <div class="flex gap-2 items-start">
              ${iconPhone}
              <span>0867.445.355</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Cột phải: Công bố + Mã số kinh doanh -->
      <div class="lg:w-[35%] lg:min-w-[280px] flex flex-col justify-start">
        <p class="text-sm leading-relaxed mb-4">
          Ngày 14/4/2025 Sở Y tế Lào Cai nhận được hồ sơ công bố (H38.16-250411-0006) cơ sở đủ điều kiện tiêm chủng của Trung tâm tiêm chủng vắc xin Thành Công.
        </p>
        <p class="font-bold text-sm mb-1">HỘ KINH DOANH TRUNG TÂM TIÊM CHỦNG VẮC XIN THÀNH CÔNG</p>
        <p class="text-sm">8460061711-001</p>
      </div>
    </div>
  </div>
</footer>
`;
}
