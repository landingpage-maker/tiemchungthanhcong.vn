export default function Step(targetId = "step") {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = `
    <section class="w-full bg-sky-100 px-4">
      <div class="max-w-7xl mx-auto md:px-16">
      <div class="bg-white p-4">

        <!-- Title -->
        <h2 class="text-2xl md:text-3xl font-bold uppercase text-blue-900 mb-8">
          Các bước thực hiện tiêm chủng
        </h2>

        <div class="space-y-6 text-blue-900">

          <!-- Step 1 -->
          <div class="flex items-start gap-3">
            <span class="text-xl">🔎</span>
            <div>
              <h3 class="font-semibold text-blue-800 text-xl">
                Bước 1: Khám sàng lọc trước tiêm
              </h3>
              <p class="text-sm md:text-lg text-blue-700 leading-relaxed mt-1">
                Bác sĩ tiến hành kiểm tra sức khỏe tổng quát và khai thác tiền sử bệnh để đánh giá khả năng đáp ứng vắc xin. Việc sàng lọc giúp xác định tình trạng hiện tại và đưa ra chỉ định tiêm phù hợp, đảm bảo an toàn trong suốt quá trình thực hiện.
              </p>
            </div>
          </div>

          <!-- Step 2 -->
          <div class="flex items-start gap-3">
            <span class="text-xl mr-2">🧴</span>
            <div>
              <h3 class="font-semibold text-blue-800 text-xl">
                Bước 2: Chuẩn bị trước và tư vấn trước tiêm
              </h3>
              <p class="text-sm md:text-lg text-blue-700 leading-relaxed mt-1">
                Điều dưỡng kiểm tra kỹ lưỡng loại vắc xin, số lô và hạn sử dụng trước khi tiêm. Đồng thời giải thích rõ đặc điểm vắc xin, lợi ích và vị trí tiêm cũng như những phản ứng có thể gặp phải sau khi tiêm.
              </p>
            </div>
          </div>

          <!-- Step 3 -->
          <div class="flex items-start gap-3">
            <span class="text-xl">💉</span>
            <div>
              <h3 class="font-semibold text-blue-800 text-xl">
                Bước 3: Thực hiện tiêm chủng
              </h3>
              <p class="text-sm md:text-lg text-blue-700 leading-relaxed mt-1">
                Mũi tiêm được thực hiện theo đúng quy trình chuyên môn, đảm bảo vô khuẩn và kỹ thuật chính xác. Điều dưỡng sử dụng dụng cụ tiêm mới, thao tác nhẹ nhàng và tuân thủ đầy đủ nguyên tắc an toàn.
              </p>
            </div>
          </div>

          <!-- Step 4 -->
          <div class="flex items-start gap-3">
            <span class="text-xl">⏱️</span>
            <div>
              <h3 class="font-semibold text-blue-800 text-xl">
                Bước 4: Theo dõi và hướng dẫn sau tiêm
              </h3>
              <p class="text-sm md:text-lg text-blue-700 leading-relaxed mt-1">
                Sau khi hoàn tất tiêm, khách hàng được theo dõi tại cơ sở khoảng 30 phút để phát hiện sớm các phản ứng bất thường. Nhân viên y tế hướng dẫn cách theo dõi tại nhà và cung cấp thông tin cần thiết để xử trí kịp thời nếu có dấu hiệu bất thường.
              </p>
            </div>
          </div>

        </div>
      </div>
      </div>
    </section>
  `
}