export default function TeenPackage(targetId = "teen-package") {
  const root = document.getElementById(targetId);
  if (!root) return;

  const iconShield = `<svg class="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V7l7-4z"/></svg>`;
  const iconUsers = `<svg class="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a4 4 0 00-4-4h-1m-4 6H2v-2a4 4 0 014-4h7m0 6v-2a4 4 0 00-4-4H6m8-4a4 4 0 10-8 0 4 4 0 008 0zm6 2a3 3 0 10-6 0 3 3 0 006 0z"/></svg>`;
  const iconSpark = `<svg class="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3l1 5-5 1 5 1-1 5 4-3 4 3-1-5 5-1-5-1 1-5-4 3-4-3z"/></svg>`;
  const iconChecklist = `<svg class="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-9 8l2 2 4-4"/></svg>`;
  const iconCalendar = `<svg class="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/></svg>`;

  const vaccines = [
    {
      stt: 1,
      disease: "Các bệnh ung thư do HPV và các bệnh liên quan",
      name: "Gardasil 9",
      origin: "Mỹ",
      regimen: "2 hoặc 3",
      doses: "3",
    },
    {
      stt: 2,
      disease: "Sốt xuất huyết",
      name: "QDenga",
      origin: "Đức",
      regimen: "2",
      doses: "2",
    },
    {
      stt: 3,
      disease: "Bạch hầu – ho gà – uốn ván",
      name: "Boostrix",
      origin: "Bỉ",
      regimen: "1",
      doses: "1",
    },
    {
      stt: 4,
      disease: "Phòng bệnh do phế cầu khuẩn",
      name: "Prevenar 20",
      origin: "Bỉ",
      regimen: "1",
      doses: "1",
    },
    {
      stt: 5,
      disease: "Cúm",
      name: "Vaxigrip Tetra",
      origin: "Sanofi/Pháp",
      regimen: "2",
      doses: "1",
    },
    {
      stt: 6,
      disease: "Viêm não Nhật bản",
      name: "Imojev",
      origin: "Sanofi/Thái Lan",
      regimen: "2",
      doses: "1",
    },
    {
      stt: 7,
      disease: "Viêm màng não do mô cầu tuýp A,C,Y,W",
      name: "Menquadfi",
      origin: "Mỹ",
      regimen: "2",
      doses: "1",
    },
    {
      stt: 8,
      disease: "Não mô cầu tuýp B",
      name: "Bexsero",
      origin: "Ý",
      regimen: "2",
      doses: "2",
    },
    {
      stt: 9,
      disease: "Thủy đậu",
      name: "Varilrix",
      origin: "GSK/Bỉ",
      regimen: "2",
      doses: "2",
    },
    {
      stt: 10,
      disease: "Sởi - Quai bị - Rubella",
      name: "Priorix",
      origin: "Bỉ",
      regimen: "2",
      doses: "2",
    },
    {
      stt: 11,
      disease: "Viêm gan A",
      name: "Havax 0,5ml",
      origin: "Việt Nam",
      regimen: "2",
      doses: "2",
    },
    {
      stt: 12,
      disease: "Thương hàn",
      name: "Typhim Vi",
      origin: "Pháp",
      regimen: "1",
      doses: "1",
    },
    {
      stt: 13,
      disease: "Tả",
      name: "mOrcvax",
      origin: "Vabiotech/Việt Nam",
      regimen: "2",
      doses: "2",
    },
  ];

  const highlights = [
    {
      icon: iconUsers,
      title: "Rà soát & tiêm nhắc đúng lứa tuổi",
      desc: "Bổ sung và tiêm nhắc lại theo khuyến nghị cho nhóm tuổi 7–17 trong giai đoạn chuyển tiếp quan trọng.",
    },
    {
      icon: iconShield,
      title: "Giảm nguy cơ lây nhiễm trong tập thể",
      desc: "Trẻ thường xuyên học tập – sinh hoạt tập thể, nguy cơ tiếp xúc cao nếu chưa tiêm đầy đủ/nhắc lại đúng lịch.",
    },
    {
      icon: iconSpark,
      title: "Bảo vệ toàn diện hơn",
      desc: "Hỗ trợ phòng ngừa các bệnh phổ biến/ nguy cơ cao như cúm, bạch hầu–ho gà–uốn ván, viêm gan, viêm não, HPV (độ tuổi phù hợp)…",
    },
    {
      icon: iconChecklist,
      title: "Tư vấn & lịch tiêm cá nhân hóa",
      desc: "Thăm khám – tư vấn dựa trên tuổi, tiền sử tiêm và tình trạng sức khỏe; theo dõi sau tiêm đúng quy định.",
    },
  ];

  root.innerHTML = `
    <main class="bg-header-bg">
      <section class="px-4 pt-8 pb-10 md:pt-10 md:pb-14">
        <div class="max-w-6xl mx-auto">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-8">
              <div class="inline-flex items-center gap-2 rounded-full bg-white/70 border border-brand-blue/10 px-4 py-2 text-brand-blue font-semibold text-xs md:text-sm">
                <span class="w-2 h-2 rounded-full bg-brand-orange"></span>
                Gói vắc xin vị thành niên & thanh niên (7–17 tuổi)
              </div>

              <h1 class="mt-4 text-2xl md:text-4xl font-extrabold text-brand-blue leading-tight">
                Bổ sung & tiêm nhắc đúng lịch – bảo vệ trong giai đoạn trưởng thành
              </h1>

              <div class="mt-5 space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Giai đoạn <strong>7–17 tuổi</strong> là thời kỳ chuyển tiếp quan trọng từ trẻ em sang vị thành niên và thanh niên,
                  với nhiều thay đổi về thể chất, nội tiết và hành vi xã hội. Trẻ thường xuyên tham gia các hoạt động học tập và sinh hoạt tập thể,
                  làm gia tăng nguy cơ tiếp xúc và lây nhiễm các bệnh truyền nhiễm nếu chưa được tiêm chủng đầy đủ hoặc chưa tiêm nhắc lại theo khuyến nghị.
                </p>
                <p>
                  Gói vắc xin dành cho tuổi vị thành niên và thanh niên <strong>7–17 tuổi</strong> được xây dựng dựa trên các hướng dẫn chuyên môn,
                  nhằm rà soát, bổ sung và tiêm nhắc lại các mũi vắc xin cần thiết theo từng độ tuổi.
                </p>
                <p>
                  Toàn bộ vắc xin được sử dụng tại trung tâm đều có nguồn gốc rõ ràng, được bảo quản và vận chuyển theo tiêu chuẩn dây chuyền lạnh nghiêm ngặt.
                  Quy trình tiêm chủng được thực hiện bởi đội ngũ nhân viên y tế có chuyên môn, tuân thủ đầy đủ các quy định về an toàn tiêm chủng và theo dõi sau tiêm.
                  Mỗi khách hàng sẽ được thăm khám, tư vấn và xây dựng lịch tiêm phù hợp dựa trên độ tuổi, tiền sử tiêm chủng và tình trạng sức khỏe tại thời điểm tiêm.
                </p>
              </div>

              <div class="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href="dang-ki-kham.html"
                  class="inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3 font-semibold text-white shadow-md shadow-brand-orange/25 hover:opacity-90 transition"
                >
                  ${iconCalendar}
                  Đặt lịch tiêm chủng
                </a>
                <a
                  href="#danh-muc-vac-xin"
                  class="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-brand-blue border border-brand-blue/15 hover:bg-white/80 transition"
                >
                  Xem danh mục mũi tiêm
                </a>
              </div>
            </div>

            <aside class="lg:col-span-4">
              <div class="bg-white rounded-3xl p-5 md:p-6 shadow-[0_24px_80px_rgba(26,66,138,0.10)] border border-brand-blue/10">
                <h2 class="text-brand-blue font-bold text-lg md:text-xl">
                  Vì sao nên tiêm giai đoạn 7–17 tuổi?
                </h2>
                <ul class="mt-4 space-y-3 text-slate-700 text-sm md:text-base">
                  <li class="flex gap-3">
                    <span class="mt-0.5">${iconShield}</span>
                    <span>Bổ sung các mũi còn thiếu, tiêm nhắc đúng thời điểm.</span>
                  </li>
                  <li class="flex gap-3">
                    <span class="mt-0.5">${iconShield}</span>
                    <span>Hạn chế nguy cơ bùng phát dịch trong trường/lớp.</span>
                  </li>
                  <li class="flex gap-3">
                    <span class="mt-0.5">${iconShield}</span>
                    <span>Giảm nguy cơ mắc bệnh và biến chứng ảnh hưởng học tập.</span>
                  </li>
                </ul>

                <div class="mt-5 rounded-2xl bg-[#F1FAFF] border border-brand-blue/10 p-4">
                  <p class="text-xs md:text-sm text-slate-600 leading-relaxed">
                    <strong class="text-brand-blue">Lưu ý:</strong> Danh mục mũi tiêm sẽ được điều chỉnh theo hướng dẫn chuyên môn và lịch sử tiêm chủng từng trẻ.
                  </p>
                </div>
              </div>
            </aside>
          </div>

          <div class="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            ${highlights
              .map(
                (h) => `
                  <div class="bg-white rounded-3xl p-5 shadow-[0_18px_60px_rgba(26,66,138,0.08)] border border-brand-blue/10">
                    <div class="w-11 h-11 rounded-2xl bg-[#F1FAFF] border border-brand-blue/10 flex items-center justify-center">
                      ${h.icon}
                    </div>
                    <h3 class="mt-4 text-brand-blue font-bold text-base md:text-lg leading-snug">${h.title}</h3>
                    <p class="mt-2 text-slate-700 text-sm leading-relaxed">${h.desc}</p>
                  </div>
                `,
              )
              .join("")}
          </div>
        </div>
      </section>

      <section id="danh-muc-vac-xin" class="px-4 pb-12 md:pb-16">
        <div class="max-w-6xl mx-auto">
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div>
              <p class="text-xs md:text-sm font-semibold tracking-wide text-brand-blue">DANH MỤC ĐỀ XUẤT</p>
              <h2 class="mt-1 text-xl md:text-3xl font-extrabold text-brand-blue">
                Các mũi vắc xin trong gói 7–17 tuổi
              </h2>
            </div>
            <div class="text-sm text-slate-600">
              Tổng: <strong class="text-brand-blue">${vaccines.length}</strong> danh mục
            </div>
          </div>

          <div class="mt-6 bg-white rounded-3xl shadow-[0_24px_80px_rgba(26,66,138,0.10)] border border-brand-blue/10 overflow-hidden">
            <div class="overflow-x-auto">
              <table class="min-w-[980px] w-full text-left">
                <thead>
                  <tr class="bg-[#E9F6FF] text-brand-blue">
                    <th class="px-4 py-3 text-xs md:text-sm font-bold uppercase">STT</th>
                    <th class="px-4 py-3 text-xs md:text-sm font-bold uppercase">Phòng bệnh</th>
                    <th class="px-4 py-3 text-xs md:text-sm font-bold uppercase">Tên vắc xin</th>
                    <th class="px-4 py-3 text-xs md:text-sm font-bold uppercase">Nước sản xuất</th>
                    <th class="px-4 py-3 text-xs md:text-sm font-bold uppercase text-center">Phác đồ</th>
                    <th class="px-4 py-3 text-xs md:text-sm font-bold uppercase text-center">Mũi trong gói</th>
                  </tr>
                </thead>
                <tbody class="text-slate-700">
                  ${vaccines
                    .map(
                      (v, idx) => `
                        <tr class="${idx % 2 === 0 ? "bg-white" : "bg-[#FBFDFF]"} border-t border-slate-100">
                          <td class="px-4 py-3 text-sm font-semibold text-brand-blue">${v.stt}</td>
                          <td class="px-4 py-3 text-sm">${v.disease}</td>
                          <td class="px-4 py-3 text-sm font-semibold">${v.name}</td>
                          <td class="px-4 py-3 text-sm">${v.origin}</td>
                          <td class="px-4 py-3 text-sm text-center font-semibold">${v.regimen}</td>
                          <td class="px-4 py-3 text-sm text-center font-semibold">${v.doses}</td>
                        </tr>
                      `,
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            <div class="px-5 py-4 border-t border-slate-100 bg-white">
              <p class="text-xs md:text-sm text-slate-600 leading-relaxed">
                Căn cứ theo hướng dẫn chuyên môn và lịch sử tiêm chủng của từng trẻ, danh mục có thể được điều chỉnh khi thăm khám và tư vấn.
              </p>
            </div>
          </div>

          <div class="mt-8 bg-gradient-to-r from-brand-blue to-[#2F6BD0] rounded-3xl px-6 py-6 md:px-8 md:py-8 text-white shadow-[0_24px_80px_rgba(26,66,138,0.18)]">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 class="text-lg md:text-2xl font-extrabold leading-snug">
                  Chủ động tiêm phòng – nền tảng cho sức khỏe dài lâu
                </h3>
                <p class="mt-1 text-white/90 text-sm md:text-base">
                  Đặt lịch để được thăm khám, tư vấn và xây dựng lịch tiêm phù hợp.
                </p>
              </div>
              <a
                href="dang-ki-kham.html"
                class="inline-flex items-center justify-center gap-2 rounded-full bg-white text-brand-blue px-6 py-3 font-semibold hover:bg-white/90 transition"
              >
                ${iconCalendar}
                Đặt lịch ngay
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  `;
}

