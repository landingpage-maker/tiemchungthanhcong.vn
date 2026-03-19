export default function Hero(targetId = "hero") {
  const root = document.getElementById(targetId);
  if (!root) return;

  root.innerHTML = `
  <section class="w-full bg-header-bg mb-5 p-3 md:p-0">
    <div class="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
      <!-- Main title -->
      <h1 class="text-center text-2xl md:text-3xl font-extrabold tracking-tight text-brand-blue uppercase">
        PHƯƠNG PHÁP BƠI THỦY LIỆU BABY FLOAT
      </h1>
      <div class="w-80 md:w-96 h-0.5 bg-brand-blue mx-auto mb-10 md:mb-12"></div>
    </div>

    <div class="max-w-6xl mx-auto px-4 bg-white rounded-tl-3xl rounded-tr-3xl">
      <div class="md:p-6 py-2">
        <h2 class="text-lg md:text-xl font-bold uppercase text-blue-900 tracking-wide">
          Bơi thủy liệu là gì? Có nên cho bé bơi thủy liệu từ sớm không?
        </h2>
        <p class="text-gray-600 text-sm md:text-base leading-relaxed">
          Bơi thủy liệu cho bé không chỉ là một hoạt động vui nhộn mà còn mang đến nhiều lợi ích thiết thực cho sự phát
          triển của trẻ nhỏ. Khi được nâng đỡ và nổi nhẹ nhàng trên mặt nước, bé sẽ cảm nhận như đang được massage tự
          nhiên, cơ thể được thư giãn, vận động linh hoạt và tự do khám phá môi trường nước một cách an toàn.
        </p>
        <p class="text-gray-600 text-sm md:text-base leading-relaxed">
          Hiện nay, bơi thủy liệu đang trở thành xu hướng được nhiều ba mẹ quan tâm trong hành trình chăm sóc và nuôi
          dạy con. Vậy bơi thủy liệu là gì? Phương pháp này có thật sự tốt cho bé không? Hãy cùng tìm hiểu 9 lợi ích nổi
          bật của bơi thủy liệu dành cho trẻ ngay trong bài viết dưới đây nhé!
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 md:gap-4">
        <div class="col-span-1">
          <img src="/images/4/1.png" alt="Hero" class="w-full h-full object-cover" />
        </div>
        <div class="col-span-1 mb-2 md:mb-0">
          <img src="/images/4/2.png" alt="Hero" class="w-full h-full object-cover" />
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">1. Bơi thủy liệu là gì?</h2>
          <p class="text-[16px]">
            Bơi thủy liệu (hay còn gọi là baby float) là phương pháp cho bé từ 2 đến 36 tháng tuổi được thả nổi an toàn
            trên mặt nước, để bé tự do vận động tay chân và vui chơi dưới nước. Sự chuyển động nhẹ nhàng của làn nước
            giống như một “liệu pháp massage tự nhiên”, giúp bé thư giãn, thoải mái và thích thú khám phá môi trường
            mới. </p>
          <p class="text-[16px]">Không chỉ mang lại niềm vui, bơi thủy liệu còn hỗ trợ cải thiện tuần hoàn máu, kích
            thích vận động toàn
            thân và góp phần giúp bé phát triển tốt các cột mốc quan trọng trong những năm đầu đời. Đồng thời, hoạt động
            này cũng khơi gợi phản xạ bơi lội tự nhiên vốn đã hình thành từ khi bé còn trong bụng mẹ.
          </p>
          <p class="text-[16px]">Khi tham gia bơi thủy liệu, bé sẽ được sử dụng phao bơi chuyên dụng và vận động trong
            hồ bơi thiết kế
            riêng, đảm bảo tiêu chuẩn an toàn và vệ sinh. Phương pháp này được nghiên cứu và phát triển đầu tiên tại
            châu Âu, sau đó phổ biến tại nhiều quốc gia như Mỹ, Úc, Singapore… và hiện nay đã được áp dụng rộng rãi tại
            Việt Nam, nhận được sự quan tâm của nhiều ba mẹ.
          </p>
        </div>
        <div class="col-span-2 py-3 md:py-0">
          <img src="/images/4/3.png" alt="Hero" class="w-full h-full object-cover" />
        </div>
        <div class="col-span-2">
          <h2  class="text-2xl md:text-3xl text-brand-blue mb-2">
            2. Những lợi ích mà bơi thủy liệu dành cho bé
          </h2>
          <p class="text-base font-semibold text-brand-blue mb-2">
            “Bơi thủy liệu cho bé có tốt không?” là câu hỏi nhiều ba mẹ quan tâm. Theo các chuyên gia, đây là phương
            pháp vận động sớm giúp trẻ phát triển toàn diện cả về thể chất lẫn tinh thần, kích hoạt cảm giác vận động
            trong nước, bơi lưu mạch, tiêu hóa và chức năng hít thở sinh lý, nhờ đó trẻ sẽ khỏe mạnh và tập trung hơn
            trong cơ thể.
          </p>
          <ul class="list-disc pl-6 text-gray-700 space-y-2">
            <li>
              <span class="font-semibold text-brand-blue">Tăng cường sức khỏe toàn diện</span><br />
              Khi bơi thủy liệu, sự vận động giúp tuần hoàn máu, trẻ khỏe hơn, giảm mệt mỏi, ít bị ốm vặt hoặc tái
              nhiễm. Việc vận động trong nước kích thích trẻ vận động toàn thân và hỗ trợ phát triển các chỉ số hình thể
              bền vững về sau.
            </li>
            <li>
              <span class="font-semibold text-brand-blue">Hỗ trợ phát triển thể chất</span><br />
              Môi trường nước an toàn và êm dịu sẽ giúp trẻ vận động dễ dàng, linh hoạt, tăng độ linh hoạt, dẻo dai,
              phát triển kỹ năng vận động sớm. Áp lực nước nhẹ nhàng còn hỗ trợ hô hấp, thúc đẩy trao đổi chất và phát
              triển hệ cơ xương chắc khỏe.
            </li>
            <li>
              <span class="font-semibold text-brand-blue">Kích thích phát triển trí não</span><br />
              Khi trẻ vận động, nước sẽ tác động lên các bộ phận trên cơ thể, kích hoạt hàng loạt giác quan và cảm thụ
              não bộ. Điều này hỗ trợ trẻ phát triển các giác quan và khả năng nhận thức sớm.
            </li>
            <li>
              <span class="font-semibold text-brand-blue">Cải thiện tiêu hóa</span><br />
              Các động tác bơi lội kết hợp massage sẽ làm dịu dạ dày, tăng lưu thông tiêu hóa, kích thích lợi khuẩn
              đường ruột, hỗ trợ phát triển tiêu hóa, hấp thu dinh dưỡng và nâng cao đề kháng.
            </li>
            <li>
              <span class="font-semibold text-brand-blue">Vận động giúp ngủ ngon</span><br />
              Sau vận động, trẻ dễ dàng ngủ sâu và ngon hơn, bởi cơ thể được thư giãn, thoải mái. Bơi thủy liệu giúp em
              bé có thói quen sinh hoạt lành mạnh, ngủ sâu, phát triển đồng hồ sinh học.
            </li>
            <li>
              <span class="font-semibold text-brand-blue">Giảm căng thẳng, tăng khả năng thích nghi</span><br />
              Hoạt động nhẹ nhàng trong nước giúp trẻ giảm cảm giác lo sợ, căng thẳng và giúp con thích nghi với môi
              trường mới tốt hơn.
            </li>
            <li>
              <span class="font-semibold text-brand-blue">Hỗ trợ phát triển hệ cơ xương và chiều cao</span><br />
              Khi bơi thủy liệu, trẻ được vận động toàn thân, kích thích xương và cơ phát triển, làm tăng sản sinh
              hormone tăng trưởng, giúp phát triển chiều cao tốt hơn.
            </li>
            <li>
              <span class="font-semibold text-brand-blue">Thư giãn tinh thần</span><br />
              Khi vận động dưới nước, bé cảm thấy vui vẻ hơn, tâm trạng thoải mái nhờ được massage nhẹ nhàng, tiếp xúc
              với nước sạch, môi trường trong lành.
            </li>
          </ul>
        </div>
        <div class="col-span-2 py-2 md:py-0">
          <img src="/images/4/4.png" alt="Hero" class="w-full h-full object-cover" />
        </div>
        <div class="col-span-2">
          <h2  class="text-2xl md:text-3xl text-brand-blue mb-2">
            3. Có nên cho bé bơi thủy liệu từ sớm không?
          </h2>
          <p class="text-[16px]">
            Việc có nên cho bé bơi thủy liệu từ sớm hay không vẫn là băn khoăn của nhiều ba mẹ. Dù phương pháp này mang
            lại nhiều lợi ích, không ít phụ huynh vẫn lo lắng vì con còn quá nhỏ, sợ việc tiếp xúc với nước sớm có thể
            ảnh hưởng đến sức khỏe.
          </p>
          <p class="text-[16px]">
            Theo các chuyên gia nhi khoa, phản xạ bơi lặn tự nhiên đã hình thành từ khi bé còn trong bụng mẹ và vẫn còn
            hoạt động trong những tháng đầu đời. Nhờ vậy, nếu được làm quen đúng cách, bé có thể thích nghi với môi
            trường nước khá nhanh và cảm thấy thoải mái khi vận động dưới nước.
          </p>
          <p class="text-[16px]">
            Nhiều chuyên gia cũng khuyến khích ba mẹ có thể cho bé vận động sớm bằng bơi thủy liệu từ khoảng 2 tháng
            tuổi, khi cơ thể đã cứng cáp hơn. Khi được thực hiện đúng kỹ thuật, sử dụng phao phù hợp và môi trường nước
            đạt chuẩn, bơi thủy liệu có thể hỗ trợ tốt cho sự phát triển thể chất và vận động của trẻ.
          </p>
          <p class="text-[16px]">
            Tuy nhiên, bơi thủy liệu cần được thực hiện dưới sự giám sát của nhân viên chuyên môn và chỉ áp dụng khi bé
            hoàn toàn khỏe mạnh, không có vấn đề đặc biệt về hô hấp, tim mạch hay da liễu. Ba mẹ nên tham khảo ý kiến
            bác sĩ trước khi cho bé tham gia và lựa chọn cơ sở uy tín để đảm bảo an toàn cũng như tối ưu lợi ích cho
            con.
          </p>
        </div>
        <div class="col-span-2">
          <h2  class="text-2xl md:text-3xl text-brand-blue mb-2">
            4. Quy trình bơi thủy liệu cho bé chuẩn tại trung tâm
          </h2>
          <p class="text-base font-semibold text-brand-blue mb-2">
            Quy trình bơi thủy liệu cho bé tại Trung tâm tiêm chủng Thành Công được thiết kế gồm 7 bước trong khoảng 45
            phút, đảm bảo an toàn và giúp bé có trải nghiệm thư giãn, phát triển toàn diện:
          </p>
          <ol class="mt-4 text-base space-y-2">
            <li>
              <span class="font-bold text-brand-blue text-brand-blue">Bước 1: Kiểm tra sức khỏe ban đầu</span><br />
              Bé được kiểm tra tình trạng sức khỏe, đo thân nhiệt và cân nặng trước khi tham gia buổi bơi để đảm bảo đủ điều kiện vận động.
            </li>
            <li>
              <span class="font-bold text-brand-blue">Bước 2: Tương tác và kích thích phản xạ</span><br />
              Kỹ thuật viên thực hiện các bài tương tác nhẹ nhàng, giao tiếp cùng bé nhằm kích thích phản xạ mắt, tăng khả năng nhận biết và kỹ năng tương tác.
            </li>
            <li>
              <span class="font-bold text-brand-blue">Bước 3: Baby Gym</span><br />
              Bé được tập các bài vận động nhẹ giúp tăng khả năng phối hợp tay – chân, phát triển phản xạ và làm quen với các chuyển động cơ bản.
            </li>
            <li>
              <span class="font-bold text-brand-blue">Bước 4: Baby Massage</span><br />
              Massage toàn thân giúp bé thư giãn hệ cơ xương, kích thích hệ miễn dịch. Các động tác massage tay, chân, lưng và bụng còn hỗ trợ hệ tiêu hóa của bé hoạt động tốt hơn.
            </li>
            <li>
              <span class="font-bold text-brand-blue">Bước 5: Bơi trong bồn thủy liệu</span><br />
              Bé được trải nghiệm bơi trong bồn thủy liệu chuyên dụng dưới sự giám sát chặt chẽ của đội ngũ kỹ thuật viên.
            </li>
            <li>
              <span class="font-bold text-brand-blue">Bước 6: Tắm lại bằng nước sạch</span><br />
              Sau khi bơi từ 10–20 phút (tùy thể trạng), bé sẽ được tắm lại bằng nước sạch. Quy trình thực hiện theo nguyên tắc 1:1 – một kỹ thuật viên chăm sóc một bé, đồng thời hướng dẫn các vận động cơ bản trong nước.
            </li>
            <li>
              <span class="font-bold text-brand-blue">Bước 7: Vệ sinh và chăm sóc sau bơi</span><br />
              Bé được vệ sinh mũi, tai, bôi kem chống hăm và mặc quần áo sạch để đảm bảo cơ thể luôn khô thoáng và thoải mái.
            </li>
          </ol>
        </div>
        <div class="col-span-2 md:col-span-1 py-4 md:py-0 md:pb-4">
          <img src="/images/4/5.png" alt="Hero" class="w-full h-full object-cover" />
        </div>
        <div class="col-span-2 md:col-span-1 pb-4">
          <img src="/images/4/6.png" alt="Hero" class="w-full h-full object-cover" />
        </div>
      </div>
  </section>
  `;
}

