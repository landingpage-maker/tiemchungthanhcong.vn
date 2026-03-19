export default function Hero(targetId = "hero") {
  const root = document.getElementById(targetId);
  if (!root) return;

  root.innerHTML = `
  <section class="w-full bg-header-bg pb-5 p-3 md:p-0">
    <div class="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
      <!-- Main title -->
      <h1
        class="text-center text-2xl md:text-3xl font-extrabold tracking-tight text-brand-blue uppercase">
        VẮC XIN CẦN TIÊM TRƯỚC VÀ TRONG THAI KỲ CHO MẸ BẦU
      </h1>
      <div class="w-80 md:w-96 h-0.5 bg-brand-blue mx-auto mb-10 md:mb-12"></div>
    </div>

    <div class="max-w-6xl mx-auto px-4 bg-white rounded-tl-3xl rounded-tr-3xl">
      <div class="md:p-6 py-2">
        <h2 class="text-lg md:text-xl font-bold uppercase text-blue-900 tracking-wide">
          Tầm quan trọng khi tiêm vắc xin cho người lớn
        </h2>
        <p class="text-gray-600 text-sm md:text-base leading-relaxed">
          Sự suy yếu miễn dịch theo tuổi cũng làm gia tăng nguy cơ mắc các bệnh truyền nhiễm phổ biến như cúm, viêm phổi
          do phế cầu hay zona thần kinh, vốn có thể gây biến chứng nặng và làm tăng nguy cơ tử vong. Đặc biệt, những
          người làm việc trong môi trường có nguy cơ lây nhiễm cao như y tế, giáo dục, dịch vụ công càng cần được tiêm
          chủng đầy đủ để bảo vệ bản thân và hạn chế nguy cơ lây lan dịch bệnh trong cộng đồng.
        </p>
        <p class="text-gray-600 text-sm md:text-base leading-relaxed">
          Trong bối cảnh dân số đang già hóa nhanh, tiêm chủng định kỳ cho người lớn trở thành giải pháp then chốt nhằm
          giảm gánh nặng điều trị, hạn chế chi phí và thời gian nằm viện, đồng thời duy trì chất lượng cuộc sống và
          hướng tới một tuổi già khỏe mạnh. Tiêm vắc xin đúng lịch kết hợp với lối sống lành mạnh chính là biện pháp
          phòng bệnh chủ động, hiệu quả và bền vững lâu dài.
        </p>
        <p class="text-gray-600 text-sm md:text-base leading-relaxed">
          Các chuyên gia khuyến cáo mọi người trưởng thành đều nên chủ động tiêm phòng, đặc biệt là những nhóm nguy cơ
          cao như phụ nữ mang thai, người cao tuổi và người mắc bệnh nền. Khi mỗi cá nhân được bảo vệ tốt hơn, cộng đồng
          cũng trở nên an toàn hơn, giảm bệnh tật và giảm áp lực đáng kể cho hệ thống y tế.
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="block md:hidden col-span-2 md:col-span-1">
          <img src="/images/5/1.jpg" alt="Hero" class="w-full h-full object-cover" />
        </div>
        <div class="col-span-1">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            1. Vắc xin phòng bệnh sốt xuất huyết
          </h2>
          <p class="text-[16px]">
            Sốt xuất huyết là bệnh truyền nhiễm do muỗi Aedes aegypti truyền, có tốc độ lan rộng nhanh hàng đầu trên thế
            giới và tiềm ẩn nguy cơ tử vong cao. Đây là bệnh lý nhiệt đới nguy hiểm, hiện đang trở thành gánh nặng y tế
            toàn cầu khi số ca mắc đã tăng khoảng 30 lần trong hơn 50 năm qua, với ước tính mỗi năm có từ 100 đến 400
            triệu trường hợp nhiễm.
          </p>
          <p class="text-[16px]">
            Tác nhân gây bệnh là virus Dengue với 4 tuýp huyết thanh gồm DENV-1, DENV-2, DENV-3 và DENV-4. Khi mắc một
            tuýp, cơ thể chỉ tạo miễn dịch với riêng tuýp đó, do đó một người có thể mắc sốt xuất huyết tối đa 4 lần
            trong đời. Đáng chú ý, các lần tái nhiễm sau thường có xu hướng diễn tiến nặng hơn so với lần nhiễm đầu
            tiên.

          </p>
          <p class="text-[16px]">
            Tiêm vắc xin phòng sốt xuất huyết được xem là biện pháp dự phòng chủ động và hiệu quả. Các nghiên cứu cho
            thấy vắc xin có thể đạt hiệu lực bảo vệ lên đến 80,2% đối với cả 4 tuýp huyết thanh, đồng thời giúp giảm
            nguy cơ nhập viện và biến chứng nặng tới 90,4% khi tiêm đầy đủ và đúng lịch khuyến cáo. Vắc xin hiện được
            chỉ định cho trẻ từ 4 tuổi, thanh thiếu niên và người lớn.
          </p>
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            2. Phòng viêm phổi và bệnh do phế cầu khuẩn
          </h2>
          <p class="text-[16px]">
            Vi khuẩn phế cầu là nguyên nhân hàng đầu gây ra các bệnh nhiễm trùng nghiêm trọng như viêm phổi, viêm màng
            não, nhiễm khuẩn huyết và nhiều bệnh lý nguy hiểm khác, có thể tiến triển nhanh và đe dọa tính mạng, đặc
            biệt ở người cao tuổi hoặc người có bệnh mạn tính như COPD, tim mạch, đái tháo đường hay lao phổi. Không chỉ
            gây nguy cơ tử vong, phế cầu còn để lại nhiều biến chứng nặng nề như tổn thương thần kinh sọ não, viêm thận,
            viêm tĩnh mạch, cũng như các di chứng lâu dài như mù, điếc, liệt hoặc suy giảm phát triển thần kinh.
          </p>
        </div>
        <div class="hidden md:block col-span-1">
          <img src="/images/5/1.jpg" alt="Hero" class="w-full h-full object-cover" />
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">3. Vắc xin phòng Ho gà - Bạch hầu - Uốn ván
          </h2>
          <p class="text-[16px]">
            Bạch hầu là bệnh truyền nhiễm cấp tính nguy hiểm, có thể gây viêm phổi, suy tim và dẫn đến tử vong chỉ trong
            vòng 6–10 ngày nếu không được điều trị kịp thời. Ho gà khiến người bệnh suy kiệt kéo dài, dễ phát sinh các
            biến chứng nặng như suy dinh dưỡng, viêm phổi, viêm não và tăng áp phổi. Uốn ván đặc biệt nguy hiểm với nguy
            cơ tử vong cao, do có thể gây các biến chứng nghiêm trọng như viêm phổi, co thắt thanh quản, co giật, thuyên
            tắc phổi và suy thận cấp.
          </p>
        </div>
        <div class="col-span-2">
          <img src="/images/5/2.jpg" alt="Hero" class="w-full h-full object-cover" />
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            4. Vắc xin phòng ung thư cổ tử cung, ung thư hậu môn, ung thư vòm họng, mụn cóc sinh dục... do virus HPV
          </h2>
          <p class="text-[16px]">
            Ung thư cổ tử cung là một trong những gánh nặng ung thư lớn nhất ở phụ nữ, thường được xem như “nỗi ám ảnh”
            đối với sức khỏe nữ giới. Trên phạm vi toàn cầu, trung bình cứ mỗi 2 phút lại có một phụ nữ tử vong do căn
            bệnh này. Tại Việt Nam, số liệu thống kê cho thấy mỗi ngày có khoảng 7 ca tử vong và 14 ca mới được chẩn
            đoán ung thư cổ tử cung. Không chỉ là nguyên nhân chính gây ung thư cổ tử cung, virus HPV còn liên quan đến
            nhiều loại ung thư khác ở cả nam và nữ như ung thư âm hộ, âm đạo, hậu môn và vòm họng.
          </p>
          <p class="text-[16px]">
            Vắc xin phòng HPV đã được nghiên cứu, phát triển và triển khai tiêm chủng rộng rãi trên toàn thế giới, chứng
            minh hiệu quả cao trong việc phòng ngừa lây nhiễm HPV, đồng thời ngăn chặn các tổn thương tiền ung thư và
            tình trạng loạn sản do virus này gây ra. Hiện nay có hai nhóm vắc xin phổ biến: vắc xin 4 tuýp phòng các
            chủng 6, 11, 16, 18 và vắc xin 9 tuýp mở rộng, bổ sung bảo vệ trước 5 chủng nguy cơ cao gồm 31, 33, 45, 52
            và 58. Nhiều nghiên cứu lâm sàng đã khẳng định vắc xin HPV an toàn, hiệu quả và tạo miễn dịch lâu dài, góp
            phần giảm đáng kể tỷ lệ mắc cũng như tử vong do ung thư cổ tử cung.
          </p>
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            5. Vắc xin phòng viêm não Nhật Bản
          </h2>
          <p class="text-[16px]">
            Viêm não Nhật Bản có thể gặp ở mọi lứa tuổi nhưng thường xảy ra nhiều nhất ở trẻ dưới 15 tuổi. Người trưởng
            thành cũng có nguy cơ mắc bệnh nếu chưa từng được tiêm chủng và có thể nhiễm virus khi đi du lịch, lao động
            hoặc công tác tại khu vực lưu hành.
          </p>
          <p class="text-[16px]">
            Mặc dù không bùng phát thành dịch lớn ở người trưởng thành, viêm não Nhật Bản lại có tỷ lệ tử vong cao và dễ
            để lại di chứng nghiêm trọng như liệt hoặc liệt tứ chi, rối loạn ngôn ngữ, hội chứng Parkinson, động kinh,
            rối loạn vận động, suy giảm trí nhớ, rối loạn tâm thần, giảm thính lực.
          </p>
          <p class="text-[16px]">
            Tiêm ngừa vắc xin phòng viêm não Nhật Bản là biện pháp bảo vệ chủ động, đặc biệt cần thiết cho người lớn
            sinh sống hoặc di chuyển vào vùng có lưu hành bệnh, giúp giảm nguy cơ mắc bệnh và hạn chế hậu quả nặng nề.
            trú ngụ tại địa phương đang lưu hành bệnh, cần áp dụng các biện pháp khẩn cấp phòng bệnh.
          </p>
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            6. Vắc xin phòng Sởi - Quai bị - Rubella
          </h2>
          <p class="text-[16px]">
            Sởi, Quai bị và Rubella là những bệnh truyền nhiễm cấp tính có tốc độ lây lan nhanh, tiềm ẩn nhiều biến
            chứng nghiêm trọng, ảnh hưởng trực tiếp đến sức khỏe và chất lượng cuộc sống. Bệnh sởi có thể dẫn đến viêm
            thanh quản, viêm phế quản - phổi, thậm chí gây tổn thương thần kinh trung ương như viêm màng não hoặc viêm
            tủy cấp.
          </p>
          <p class="text-[16px]">
            Bệnh quai bị thường gây viêm tinh hoàn ở nam giới, viêm buồng trứng ở nữ giới, làm gia tăng nguy cơ vô sinh.
            Đặc biệt, bệnh rubella khi xảy ra ở phụ nữ mang thai có thể gây hậu quả nặng nề như sảy thai, thai chết lưu,
            sinh non hoặc hội chứng rubella bẩm sinh với nhiều dị tật nghiêm trọng gồm điếc bẩm sinh, bệnh tim bẩm sinh,
            đục thủy tinh thể, tật đầu nhỏ, bất thường về mắt và chậm phát triển trí tuệ.
          </p>
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            7. Vắc xin phòng thủy đậu
          </h2>
          <p class="text-[16px]">
            Người lớn có nguy cơ mắc thủy đậu cao hơn trẻ em khoảng 1,6 lần, đồng thời đối mặt với tỷ lệ biến chứng nặng
            như viêm phổi, nhiễm trùng da, nhiễm khuẩn hô hấp cao hơn, kéo theo số ca tử vong vượt trội. Viêm phổi do
            thủy đậu có tỷ lệ tử vong 10 - 30%, trong khi viêm não biến chứng từ thủy đậu ghi nhận tỷ lệ tử vong 5 -
            20%.
          </p>
          <p class="text-[16px]">
            Phụ nữ mang thai, đặc biệt trong giai đoạn 13 - 20 tuần, nếu mắc thủy đậu có thể đối diện nguy cơ sảy thai
            hoặc gây ra dị tật bẩm sinh cho thai nhi, bao gồm dị dạng hộp sọ, bất thường tim mạch phức tạp, chứng đầu
            nhỏ và nhiều di chứng nghiêm trọng khác.
          </p>
          <p class="text-[16px]">
            Ở trẻ sơ sinh, thủy đậu lây truyền từ mẹ trong giai đoạn chu sinh thường diễn biến rất nặng nề, với tỷ lệ tử
            vong có thể lên tới 30%.
          </p>
          <p class="text-[16px]">
            Tiêm vắc xin phòng bệnh thuỷ đậu ở người lớn là cách tốt nhất để phòng ngừa những biến chứng nguy hiểm của
            bệnh.
          </p>
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            8. Vắc xin phòng uốn ván
          </h2>
          <p class="text-[16px]">
            Uốn ván là một trong những nguyên nhân gây tử vong đáng kể tại nhiều quốc gia đang phát triển ở châu Á, châu
            Phi và Nam Mỹ, đặc biệt lưu hành phổ biến tại khu vực nông thôn và những vùng có khí hậu nhiệt đới. Ở Việt
            Nam, bệnh vẫn ghi nhận các ca mắc rải rác tại hầu hết các tỉnh, thành. Tất cả các lứa tuổi đều có nguy cơ
            nhiễm bệnh, trong đó nhóm nguy cơ cao thường gặp là nông dân, người làm nghề chăn nuôi và người sử dụng ma
            túy qua đường tiêm chích.
          </p>
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            9. Viêm màng não do não mô cầu khuẩn
          </h2>
          <p class="text-[16px]">
            Vi khuẩn não mô cầu lây truyền chủ yếu qua giọt bắn đường hô hấp và tiếp xúc gần, có khả năng gây ra các
            bệnh lý xâm lấn nghiêm trọng như viêm màng não, sốc nhiễm trùng và nhiễm khuẩn huyết, từ đó dẫn đến suy đa
            cơ quan và rối loạn đông máu. Trong một số trường hợp hiếm, bệnh còn có thể biểu hiện dưới dạng viêm phổi,
            viêm khớp hoặc viêm nội tâm mạc.
          </p>
          <p class="text-[16px]">
            Ở giai đoạn đầu, các triệu chứng thường dễ bị nhầm với cúm như sốt, buồn nôn, đau đầu và mệt mỏi. Tuy nhiên,
            chỉ sau khoảng 9–15 giờ, người bệnh có thể xuất hiện cứng cổ, sợ ánh sáng và đau dữ dội; tiếp đó trong 16–24
            giờ, bệnh có thể tiến triển nhanh sang hôn mê, mê sảng, co giật và thậm chí tử vong.
          </p>
          <p class="text-[16px]">
            Do khởi phát đột ngột, diễn tiến cực nhanh và nguy cơ tử vong cao chỉ trong vòng 24 giờ, bệnh do não mô cầu
            được xếp vào nhóm các bệnh truyền nhiễm có tỷ lệ tử vong cao tại Việt Nam. Ngay cả khi được cứu sống, người
            bệnh vẫn có thể phải đối mặt với nhiều di chứng nặng nề, thậm chí tàn tật suốt đời.
          </p>
          <p class="text-[16px]">
            Bộ Y tế khuyến cáo tiêm vắc xin phòng não mô cầu cho người trưởng thành, người suy giảm miễn dịch và người
            có bệnh nền nhằm phòng ngừa các bệnh lý như viêm màng não, nhiễm khuẩn huyết, viêm màng tim, viêm khớp, viêm
            mũi họng và viêm phổi do não mô cầu gây ra, đặc biệt đối với 5 nhóm huyết thanh phổ biến gồm A, B, C, Y và
            W-135.
          </p>
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            10. Vắc xin phòng viêm gan A, B
          </h2>
          <p class="text-[16px]">
            Viêm gan siêu vi B là bệnh truyền nhiễm có tốc độ lây lan cao, có thể gây viêm gan cấp tính, mạn tính, tiến
            triển đến xơ gan và ung thư gan. Tiêm vắc xin viêm gan A, B cho người lớn là biện pháp phòng bệnh chủ động,
            đặc biệt cần thiết đối với những người chưa có kháng thể hoặc nồng độ kháng thể đã suy giảm, không còn khả
            năng bảo vệ cơ thể.
          </p>
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            11. Vắc xin phòng bệnh zona thần kinh
          </h2>
          <p class="text-[16px]">
            Zona thần kinh là bệnh do virus Varicella Zoster gây ra, tấn công hệ thần kinh nhưng biểu hiện chủ yếu trên
            da. Người mắc bệnh thường cảm thấy đau rát dữ dội, nóng bỏng, ngứa ran tại vùng da tổn thương, kèm theo sốt,
            mệt mỏi và mất ngủ. Các mụn nước đặc trưng mọc thành từng cụm, phân bố lệch một bên cơ thể; khi vỡ dễ gây
            loét, rỉ dịch, sau đó khô lại, đóng vảy và dần hồi phục. Tuy nhiên, nếu chăm sóc không đúng cách, người bệnh
            có thể bị thâm da hoặc để lại sẹo sau khi lành.
          </p>
          <p class="text-[16px]">
            Bệnh có thể xảy ra ở mọi lứa tuổi, nhưng thường gặp hơn ở người cao tuổi và những người suy giảm miễn dịch.
            Nếu không được điều trị kịp thời, zona thần kinh có thể gây ra nhiều biến chứng nghiêm trọng như liệt mặt,
            giảm thị lực, mù lòa, viêm não hoặc viêm màng não. Theo số liệu của Trung tâm Kiểm soát và Phòng ngừa Dịch
            bệnh Hoa Kỳ (CDC), khoảng 1–4% bệnh nhân phải nhập viện do biến chứng, và 10–18% gặp tình trạng đau dây thần
            kinh kéo dài ngay cả sau khi tổn thương da đã hồi phục.
          </p>
          <p class="text-[16px]">
            Vắc xin Shingrix được khuyến nghị cho người từ 50 tuổi trở lên và người từ 18 tuổi có nguy cơ cao mắc bệnh.
            Vắc xin này cho hiệu quả phòng bệnh lên đến 97%, đồng thời giúp giảm đáng kể nguy cơ đau dây thần kinh sau
            zona cũng như các biến chứng nặng khác, với hiệu lực bảo vệ duy trì trên 90% theo thời gian.
          </p>
        </div>
        <div class="col-span-2">
          <h2 class="text-2xl md:text-3xl text-brand-blue mb-2">
            12. Vắc xin phòng virus hợp bào hô hấp RSV
          </h2>
          <p class="text-[16px]">
            Vắc xin Abrysvo là vắc xin phòng các bệnh nhiễm trùng đường hô hấp nguy hiểm do virus hợp bào hô hấp (RSV)
            gây ra. Khi tiêm cho phụ nữ trong thai kỳ, vắc xin giúp tạo miễn dịch thụ động, bảo vệ trẻ nhũ nhi khỏi các
            bệnh đường hô hấp dưới do RSV gây ra trong giai đoạn từ khi sinh đến 6 tháng tuổi. Ngoài ra, Abrysvo cũng
            được sử dụng chủ động cho người từ 60 tuổi trở lên nhằm phòng ngừa các bệnh lý đường hô hấp dưới liên quan
            đến RSV.
          </p>
          <p class="text-[16px]">
            Vắc xin Abrysvo được chỉ định cho hai nhóm đối tượng chính: phụ nữ mang thai, với thời điểm tiêm tối ưu từ
            tuần 24 đến 36 của thai kỳ (trước ngày dự sinh ít nhất 2 tuần), và người từ 60 tuổi trở lên.
          </p>
          <p class="text-[16px]">
            Bên cạnh đó, vắc xin Arexvy là vắc xin tái tổ hợp thế hệ mới, có tác dụng phòng ngừa các bệnh nhiễm trùng
            đường hô hấp dưới nghiêm trọng như viêm phổi, viêm phế quản và suy hô hấp do virus RSV gây ra, đặc biệt ở
            người cao tuổi và người có bệnh nền. Đây là nhóm đối tượng có nguy cơ cao mắc bệnh, dễ diễn tiến nặng, phải
            nhập viện và tăng nguy cơ tử vong. Vắc xin Arexvy hiện được chỉ định tiêm cho người từ 60 tuổi trở lên để
            tăng cường bảo vệ trước các biến chứng nặng do RSV.
          </p>
        </div>
        <div class="col-span-2 mb-10">
          <img src="/images/5/3.png" alt="Danh mục tiêm chủng">
        </div>
      </div>
  </section>
  `;
}

