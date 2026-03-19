export default function LichTiemPhong(targetId = "lichtiemphong") {
  const root = document.getElementById(targetId);
  if (!root) return;

  root.innerHTML = `
    <section class="max-w-6xl mx-auto px-4 md:px-0">
      <h2 class="text-lg md:text-3xl bg-white font-bold uppercase text-blue-900 tracking-wide p-4">
        <div class="md:mt-10">Lịch tiêm phòng cho bà bầu (Khuyến cáo)</div>
      </h2>
      <div>
        <img src="/images/3/lich-tiem-phong.png" />
      </div>
    </section>
  `

}