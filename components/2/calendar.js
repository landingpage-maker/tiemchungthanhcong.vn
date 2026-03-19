export default function Calendar(targetId = "calendar") {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = `
<section class="w-full bg-sky-100 pt-16">
  <div class="max-w-7xl mx-auto px-4">

    <!-- Title -->
    <div class="text-center mb-12">
      <h2 class="text-xl md:text-3xl font-bold uppercase text-blue-900 tracking-wide">
        Lịch tiêm chủng cho bé theo từng tháng tuổi
      </h2>
      <div class="w-80 md:w-96 h-0.5 bg-blue-700 mx-auto mt-4 rounded"></div>
    </div>

    <!-- Image Full + Text Overlay -->
    <div class="relative rounded-t-[60px] overflow-hidden shadow-xl">

      <!-- Background Image -->
      <img
        src="/images/2/1.png"
        alt="Tiêm chủng cho bé"
        class="w-full h-[600px] object-cover"
      />

      <!-- Overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>

      <!-- Text Content -->
      <div class="absolute inset-y-0 left-0 flex items-center">
        <div class="max-w-3xl p-3 md:p-12 text-gray-700 md:space-y-6 text-[10px] md:text-sm leading-relaxed">
          <p>
            Khi trẻ mới chào đời, bé sẽ nhận được nguồn kháng thể thụ động từ mẹ giúp bảo vệ cơ thể trong những ngày đầu tiên. Tuy nhiên, lượng kháng thể này sẽ giảm dần theo thời gian, trong khi hệ miễn dịch của trẻ vẫn còn non nớt và chưa hoàn thiện để chống lại các tác nhân gây bệnh. Đặc biệt, trẻ sinh non hoặc trong giai đoạn những năm đầu đời có nguy cơ mắc nhiều bệnh lý nghiêm trọng hơn. Những bệnh như viêm phổi, viêm phế quản, bạch hầu, ho gà, uốn ván, tiêu chảy, viêm màng não… nếu không được phát hiện và xử trí kịp thời có thể gây biến chứng nặng, ảnh hưởng lớn đến sức khỏe, thậm chí đe dọa tính mạng của trẻ. Vì vậy, tiêm chủng đầy đủ và đúng lịch trong suốt giai đoạn từ sơ sinh đến 36 tháng tuổi là hết sức cần thiết. Đây là phương pháp an toàn, hiệu quả nhất giúp trẻ hình thành hàng rào miễn dịch vững chắc, phòng ngừa các bệnh truyền nhiễm nguy hiểm và hỗ trợ phát triển khỏe mạnh.
          </p>

          <p>
            Thấu hiểu nhu cầu đó, Trung Tâm Tiêm Chủng Vắc Xin Thành Công - Lào Cai triển khai phác đồ tiêm chủng ưu tiên dành cho trẻ từ 0–36 tháng tuổi, tuân thủ đầy đủ khuyến cáo của Bộ Y tế. Phác đồ được xây dựng nhằm tối ưu khả năng tạo miễn dịch cho bé trong giai đoạn 3 năm đầu đời – thời kỳ hệ miễn dịch còn non yếu và cần được bảo vệ liên tục trước các bệnh truyền nhiễm nguy hiểm. Trẻ được theo dõi và nhắc lịch theo từng mốc quan trọng, giúp đảm bảo tiêm đúng – đủ – kịp thời, hạn chế tối đa nguy cơ bỏ sót mũi tiêm.
          </p>

          <p>
            Trung Tâm Tiêm Chủng Vắc Xin Thành Công – Lào Cai được đầu tư đồng bộ hệ thống trang thiết bị hiện đại, đáp ứng tiêu chuẩn cao của cơ sở tiêm chủng chất lượng. Trung tâm thường xuyên cập nhật các loại vắc xin mới, phù hợp với từng nhóm tuổi từ sơ sinh đến 36 tháng. Tất cả vắc xin đều được bảo quản trong dây chuyền lạnh đạt chuẩn GSP, đảm bảo duy trì hiệu lực và độ ổn định khi sử dụng. Đội ngũ bác sĩ và điều dưỡng giàu kinh nghiệm, được đào tạo chuyên sâu về y học dự phòng và an toàn tiêm chủng. Trước mỗi mũi tiêm, trẻ đều được thăm khám, sàng lọc kỹ lưỡng và tư vấn chi tiết nhằm đảm bảo đủ điều kiện sức khỏe và giảm thiểu tối đa rủi ro. Lựa chọn tiêm chủng theo phác đồ ưu tiên 0–36 tháng tuổi tại Trung Tâm Tiêm Chủng Vắc Xin Thành Công – Lào Cai sẽ giúp trẻ xây dựng nền tảng miễn dịch vững vàng, phát triển khỏe mạnh ngay từ những năm đầu đời.
          </p>
        </div>
      </div>

    </div>

  </div>
  <div class="max-w-7xl mx-auto px-4">
    <img src="/images/2/lich-tiem-chung.png" alt="Calendar">
  </div>

</section>
    `
}