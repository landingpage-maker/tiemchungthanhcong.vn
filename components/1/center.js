export default function Center(targetId = "center") {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = `
<section class="bg-[#E6F7FF] py-12 md:py-16">
  <div class="max-w-6xl mx-auto px-4">
    <!-- Tiêu đề chính -->
    <h1 class="text-brand-blue text-xl md:text-2xl lg:text-3xl font-bold text-center mb-2">
      TRUNG TÂM TIÊM CHỦNG VẮC XIN THÀNH CÔNG - LÀO CAI
    </h1>
    <div class="w-80 md:w-96 h-0.5 bg-brand-blue mx-auto mb-10 md:mb-12"></div>

    <!-- Hai cột: Nội dung + Ảnh -->
    <div class="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
      <!-- Cột trái: Về chúng tôi + 3 đoạn văn -->
      <div class="flex-1">
        <h2 class="text-brand-blue text-lg md:text-xl font-bold mb-2">VỀ CHÚNG TÔI:</h2>
        <div class="w-12 h-0.5 bg-brand-blue mb-6"></div>
        <div class="space-y-4 text-gray-800 text-sm leading-relaxed">
          <p>
            Được thành lập từ năm 2019, trung tâm tiêm chủng tự hào là đơn vị y tế dự phòng uy tín, đã phục vụ hơn 1.000.000 khách hàng trên toàn hệ thống. Với định hướng phát triển bền vững và lấy chất lượng chuyên môn làm nền tảng, trung tâm không ngừng nâng cao tiêu chuẩn dịch vụ, đảm bảo an toàn - chính xác – hiệu quả trong từng quy trình tiêm chủng.
          </p>
          <p>
            Trung tâm cung cấp đầy đủ các loại vắc-xin dành cho trẻ em và người lớn, được bảo quản trong hệ thống dây chuyền lạnh đạt chuẩn, nguồn gốc rõ ràng và được kiểm soát nghiêm ngặt. Quy trình tiêm chủng được thực hiện theo đúng hướng dẫn chuyên môn của Bộ Y tế, từ khâu tư vấn, sàng lọc trước tiêm, thực hiện tiêm đến theo dõi sau tiêm.
          </p>
          <p>
            Đội ngũ bác sĩ và nhân viên y tế có trình độ chuyên môn cao, nhiều kinh nghiệm trong lĩnh vực tiêm chủng, luôn sẵn sàng tư vấn lịch tiêm phù hợp theo từng độ tuổi và tình trạng sức khỏe. Trung tâm hướng đến việc mang lại giải pháp phòng bệnh chủ động, giúp khách hàng an tâm bảo vệ sức khỏe bản thân và gia đình một cách khoa học, hiệu quả và lâu dài.
          </p>
        </div>
      </div>

      <!-- Cột phải: Ảnh -->
      <div class="w-full lg:w-[45%] lg:min-w-[320px] shrink-0">
        <img
          src="images/1/1.jpg"
          alt="Đội ngũ y tế chăm sóc trẻ tại Trung tâm tiêm chủng Thành Công"
          class="w-full aspect-[4/3] object-cover rounded-xl shadow-md"
        />
      </div>
    </div>
  </div>
</section>
`;
}
