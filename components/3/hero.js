export default function Hero(targetId = "hero") {
  const root = document.getElementById(targetId);
  if (!root) return;

  root.innerHTML = `
  <section class="w-full bg-header-bg pt-4 pl-4 pr-4 md:p-0">
    <div class="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
      <!-- Main title -->
      <h1
        class="text-center text-2xl md:text-3xl font-extrabold tracking-tight text-brand-blue uppercase mt-10"
      >
        VẮC XIN CẦN TIÊM TRƯỚC VÀ TRONG THAI KỲ CHO MẸ BẦU
      </h1>
      <div class="w-80 md:w-96 h-0.5 bg-brand-blue mx-auto mb-10 md:mb-12"></div>
    </div>

    <div
      class="max-w-6xl mx-auto px-4 bg-white rounded-tl-3xl rounded-tr-3xl"
    >
      <div class="md:p-6 py-2">
        <h2
          class="text-lg md:text-xl font-bold uppercase text-blue-900 tracking-wide"
        >
          Trước khi mang thai cần tiêm phòng những vắc xin gì?
        </h2>
        <p class="text-gray-600 text-sm md:text-base leading-relaxed">
          Tiêm vắc xin đầy đủ trước mang thai không chỉ giúp bảo vệ sức khỏe
          mẹ mà còn giúp thai nhi thừa hưởng miễn dịch thụ động từ mẹ, phát
          triển đầy đủ và toàn diện về thể chất và tinh thần, tránh nguy cơ
          mắc các bệnh truyền nhiễm nguy hiểm trong những tháng đầu đời, đặc
          biệt là khi trẻ chưa đủ tuổi chủng ngừa các loại vắc xin.
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 md:gap-4">
        <div class="block md:hidden col-span-2 md:col-span-1 mb-2 md:mb-0">
          <img
            src="/images/3/right.png"
            alt="Hero"
            class="w-full h-full object-contain"
          />
        </div>
        <div class="col-span-1">
          <h2 class="text-2xl md:text-3xl text-brand-blue">1. Vắc xin cúm</h2>
          <p class="text-[16px]">
            Cúm là bệnh nhiễm trùng hô hấp khá phổ biến và thường có thể hồi
            phục nếu được chăm sóc, điều trị đúng cách ở người khỏe mạnh. Tuy
            nhiên, đối với phụ nữ mang thai, đặc biệt trong 3 tháng đầu, nhiễm
            cúm có thể tiềm ẩn nguy cơ gây dị tật bẩm sinh cho thai nhi.
            Trường hợp mẹ bị cúm nặng với biểu hiện sốt cao, nhiễm trùng và
            nhiễm độc do virus có thể dẫn đến sảy thai hoặc thai lưu. Vì vậy,
            việc tiêm vắc xin cúm được xem là biện pháp quan trọng, cần thiết
            cho phụ nữ đang có kế hoạch mang thai cũng như trong suốt thai kỳ.
          </p>
          <h2 class="text-2xl md:text-3xl text-brand-blue">
            2. Vắc xin Ho gà - Bạch hầu - Uốn ván
          </h2>
          <p class="text-[16px]">
            Ho gà là bệnh nhiễm trùng hô hấp cấp tính, dễ lây lan và đặc biệt
            nguy hiểm đối với trẻ nhỏ, nhất là trẻ dưới 1 tuổi chưa được tiêm
            phòng, do bệnh có thể tiến triển nặng và gây biến chứng nghiêm
            trọng. Bạch hầu ở phụ nữ mang thai làm tăng nguy cơ tử vong, thai
            lưu hoặc sinh non, đồng thời có thể gây suy hô hấp, tổn thương
            tim, thận và hệ thần kinh. Uốn ván là bệnh có tỷ lệ tử vong rất
            cao (khoảng 25%–90%), đặc biệt ở phụ nữ mang thai và trẻ sơ sinh.
            Nếu người mẹ chưa được tiêm phòng, trẻ sau sinh sẽ không nhận được
            miễn dịch thụ động từ mẹ, dẫn đến nguy cơ mắc bệnh cao và diễn
            biến nặng nề. Vì vậy, tiêm vắc xin phòng Ho gà – Bạch hầu – Uốn
            ván là biện pháp quan trọng nhằm bảo vệ sức khỏe cho cả mẹ và bé.
          </p>
          <h2 class="text-2xl md:text-3xl text-brand-blue">
            3. Vắc xin phòng phế cầu khuẩn
          </h2>
          <p class="text-[16px]">
            Phế cầu khuẩn là tác nhân gây ra nhiều bệnh nhiễm trùng nghiêm
            trọng như viêm phổi, viêm tai giữa, nhiễm khuẩn huyết và viêm màng
            não. Hiện nay, không chỉ trẻ em mà người lớn, đặc biệt là người
            cao tuổi hoặc có bệnh nền, cũng có nguy cơ mắc bệnh cao và việc
            điều trị gặp nhiều khó khăn do tình trạng kháng kháng sinh. Bên
            cạnh đó, những tổn thương phổi sau khi nhiễm Covid-19 càng làm
            tăng nguy cơ biến chứng hô hấp, khiến nhiều người chủ động hơn
            trong việc tiêm vắc xin phòng phế cầu khuẩn để hạn chế tác động
            kép lên hệ hô hấp. Chi phí điều trị các bệnh do phế cầu khuẩn gây
            ra thường rất cao, có thể lên đến hàng trăm triệu đồng cho mỗi ca
            và kéo dài trong thời gian dài.
          </p>
        </div>
        <div class="hidden md:block col-span-1">
          <img
            src="/images/3/right.png"
            alt="Hero"
            class="w-full h-full object-contain"
          />
        </div>
        <div class="col-span-2 md:col-span-1 py-2 md:py-0">
          <img
            src="/images/3/left.png"
            alt="Hero"
            class="w-full h-full object-contain"
          />
        </div>
        <div
          class="col-span-1 text-lg flex flex-col justify-between min-h-[320px]"
        >
          <div class="flex-1 flex flex-col justify-between gap-4">
            <h2 class="text-2xl md:text-3xl text-brand-blue">
              4. Vắc xin phòng Sởi – quai bị – Rubella
            </h2>
            <p class="text-[16px]">
              Sởi: <br />
              Phụ nữ mang thai mắc sởi có nguy cơ bội nhiễm do suy giảm miễn
              dịch, làm tăng nguy cơ suy thai, sảy thai, sinh non và dị tật
              bẩm sinh, đặc biệt trong 3 tháng đầu thai kỳ.
            </p>
            <p class="text-[16px]">
              Quai bị: <br />
              Virus quai bị có thể gây viêm buồng trứng, tổn thương tế bào
              trứng và ảnh hưởng nghiêm trọng đến sức khỏe sinh sản. Nếu mắc
              bệnh trong thai kỳ, nhất là ở 3 tháng đầu và 3 tháng cuối, nguy
              cơ dị tật thai nhi, sinh non hoặc thai chết lưu sẽ tăng cao.
            </p>
            <p class="text-[16px]">
              Rubella: <br />
              Nhiễm Rubella khi mang thai có thể dẫn đến sinh non, thai lưu và
              hội chứng Rubella bẩm sinh với các dị tật nặng về tim, mắt và hệ
              thần kinh. Nguy cơ dị tật có thể lên đến 70–80% nếu mẹ nhiễm
              bệnh trong giai đoạn đầu thai kỳ.
            </p>
            <p class="text-[16px]">
              Khuyến cáo tiêm phòng: <br />
              Phụ nữ nên chủ động tiêm vắc xin phối hợp Sởi – Quai bị –
              Rubella trước khi mang thai ít nhất 1 tháng (tốt nhất 3 tháng)
              để đảm bảo hiệu quả miễn dịch. Ngoài ra, có thể lựa chọn vắc xin
              phối hợp 4 trong 1 phòng Sởi – Quai bị – Rubella – Thủy đậu,
              giúp tăng cường bảo vệ toàn diện trước khi bước vào thai kỳ.
            </p>
          </div>
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue">
            5. Vắc xin Thủy đậu
          </h2>
          <p class="text-[16px]">
            Phụ nữ mang thai nếu nhiễm virus thủy đậu trong 3 tháng đầu có
            nguy cơ cao mắc hội chứng thủy đậu bẩm sinh ở thai nhi. Hội chứng
            này có thể gây các tổn thương đặc trưng như sẹo da do bóng nước,
            đầu nhỏ, trẻ sinh nhẹ cân, chậm phát triển tâm thần và các rối
            loạn tiêu hóa như trào ngược dạ dày – thực quản. Khoảng 30% trẻ
            mắc thủy đậu bẩm sinh có nguy cơ tử vong và 15% trẻ có thể phát
            triển bệnh Zona trong 4 năm đầu đời. Phụ nữ chưa có miễn dịch cần
            tiêm phòng trước khi mang thai; nếu đã từng tiêm từ nhỏ vẫn nên
            tiêm nhắc lại 1 mũi để đảm bảo mức bảo vệ. Thời điểm tiêm khuyến
            cáo: ít nhất 3 tháng trước khi mang thai.
          </p>
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue">
            6. Vắc xin Viêm não Nhật Bản
          </h2>
          <p class="text-[16px]">
            Viêm não Nhật Bản là bệnh nhiễm virus nguy hiểm với tỷ lệ tử vong
            khoảng 25–30%. Trong số bệnh nhân sống sót, khoảng 50% phải đối
            mặt với di chứng nặng nề như tổn thương thần kinh, khó khăn trong
            học tập và rối loạn hành vi. Khi mắc bệnh trong thai kỳ, virus có
            thể ảnh hưởng trực tiếp đến sự phát triển của thai nhi. Do đó, phụ
            nữ nên chủ động hoàn thành phác đồ tiêm vắc xin viêm não Nhật Bản
            trước khi mang thai để phòng ngừa nguy cơ nhiễm bệnh trong thai
            kỳ.
          </p>
        </div>
      </div>
      <div class="col-span-2">
        <h2 class="text-2xl md:text-3xl text-brand-blue">
          7. Vắc xin Viêm gan B
        </h2>
        <p class="text-[16px]">
          Nếu mẹ nhiễm viêm gan B trong thai kỳ, đặc biệt ở 3 tháng cuối, nguy
          cơ lây truyền virus sang con có thể lên tới 90%. Trẻ sinh ra từ mẹ
          nhiễm bệnh có nguy cơ cao trở thành người mang virus mạn tính và đối
          mặt với nhiều biến chứng gan về sau. Vì vậy, phụ nữ nên hoàn thành
          đủ 3 mũi vắc xin viêm gan B trước khi mang thai để bảo vệ sức khỏe
          cho cả mẹ và bé.
        </p>
      </div>
      <div class="col-span-2">
        <h2 class="text-2xl md:text-3xl text-brand-blue">
          8. Các vắc xin nên cân nhắc bổ sung trước thai kỳ
        </h2>
        <p class="text-[16px]">
          Ngoài các vắc xin thiết yếu, phụ nữ chuẩn bị mang thai còn được
          khuyến cáo tiêm thêm: Vắc xin HPV: Phòng ung thư cổ tử cung và các
          bệnh lây truyền qua đường tình dục. Vắc xin não mô cầu (A, C, Y, W):
          Phòng viêm màng não, nhiễm khuẩn huyết và viêm phổi do não mô cầu.
          Việc chủ động tiêm phòng đầy đủ trước mang thai giúp tạo nền tảng
          miễn dịch vững chắc, đảm bảo thai kỳ an toàn và giảm thiểu tối đa
          các nguy cơ bệnh truyền nhiễm nguy hiểm cho mẹ và trẻ sơ sinh.
        </p>
      </div>
    </div>
  </section>
  `;
}

