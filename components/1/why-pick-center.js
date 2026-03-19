const items = [
  {
    title: 'Bác sĩ có bằng cấp - giàu kinh nghiệm',
    description: 'Trung tâm quy tụ đội ngũ y bác sĩ được đào tạo bài bản, giàu kinh nghiệm trong lĩnh vực tiêm chủng cho mọi lứa tuổi, từ trẻ em, người trưởng thành đến người cao tuổi. Mỗi khách hàng đều được thăm khám, sàng lọc và tư vấn kỹ lưỡng trước khi tiêm, nhằm đảm bảo chỉ định phù hợp với tình trạng sức khỏe và nhu cầu phòng bệnh. Quy trình thực hiện được tuân thủ chặt chẽ, mang lại sự an tâm và tin tưởng cho khách hàng khi sử dụng dịch vụ.',
  },
  {
    title: 'Chất lượng vắc-xin chính hãng từ các tập đoàn dược uy tín toàn cầu',
    description: 'Trung tâm sử dụng nguồn vắc-xin chính hãng, được nhập khẩu từ các tập đoàn dược phẩm uy tín trên thế giới, có đầy đủ chứng từ và được kiểm định chất lượng theo quy định của Bộ Y tế. Nguồn vắc-xin rõ ràng, minh bạch giúp bảo đảm hiệu quả phòng bệnh lâu dài và an toàn cho nhiều nhóm đối tượng khác nhau, bao gồm trẻ em, người lớn và người cao tuổi.',
  },
  {
    title: 'Hệ thống bảo quản đạt chuẩn GSP – WHO',
    description: 'Toàn bộ vắc-xin được bảo quản trong hệ thống dây chuyển lạnh đạt tiêu chuẩn GSP – WHO, với thiết bị chuyên dụng và hệ thống giám sát nhiệt độ liên tục 24/7. Quy trình bảo quản nghiêm ngặt từ khâu tiếp nhận, lưu trữ đến sử dụng giúp duy trì chất lượng vắc-xin ở trạng thái tối ưu, bảo đảm hiệu quả khi tiêm chủng cho mọi khách hàng.',
  },
  {
    title: 'Không gian thiết kế thân thiện, phù hợp cho nhiều độ tuổi',
    description: 'Không gian tiêm chủng được thiết kế sạch sẽ, khoa học và thân thiện, phù hợp cho cả trẻ em, người trưởng thành và người cao tuổi. Khu vực chờ rộng rãi, riêng tư, giúp khách hàng cảm thấy thoải mái và yên tâm trong suốt quá trình thăm khám và tiêm chủng. Môi trường y tế hiện đại, tiện nghi góp phần nâng cao trải nghiệm dịch vụ và chất lượng chăm sóc sức khỏe toàn diện cho cộng đồng.',
  },
];

export default function WhyPickCenter(targetId = "app") {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = `
    <section class="bg-brand-blue py-12 md:py-8">
      <div class="max-w-6xl mx-auto px-4">
        <h2 class="text-white text-xl md:text-2xl font-bold mb-7">
          TẠI SAO CHỌN TRUNG TÂM TIÊM CHỦNG VẮC XIN THÀNH CÔNG
        </h2>

        <div class="space-y-6 md:space-y-8">
          ${items
            .map(
              (item, i) => `
          <div class="flex gap-4 md:gap-5 items-start">
            <div class="flex flex-col items-center shrink-0">
              <div class="w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-lg md:text-xl">
                ${i + 1}
              </div>
              <div class="w-1 h-40 md:h-16 bg-white/60 mt-12 md:mt-3 rounded-lg"></div>
            </div>
            <div class="flex-1 min-w-0">
              <div class="inline-block px-4 py-2 rounded-full bg-[#5B9FD9] mb-3">
                <h3 class="text-white font-bold text-[15px] md:text-base">${item.title}</h3>
              </div>
              <p class="text-white text-sm leading-relaxed opacity-95">
                ${item.description}
              </p>
            </div>
          </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
