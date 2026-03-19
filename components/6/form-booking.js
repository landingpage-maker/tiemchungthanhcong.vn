export default function FormBooking(targetId = "form-booking") {
  const root = document.getElementById(targetId);

  if (!root) return;

  root.innerHTML = `
    <section
      class="px-4 py-10 md:py-14 bg-gradient-to-b from-[#E5F4FF] to-[#F7FBFF]"
    >
      <div class="max-w-5xl mx-auto">
        <div
          class="bg-white rounded-3xl shadow-[0_24px_80px_rgba(26,66,138,0.12)] p-6 md:p-10"
        >
          <div class="space-y-1 text-center md:text-left">
            <p
              class="text-xs md:text-sm font-semibold tracking-wide text-brand-blue"
            >
              ĐĂNG KÝ DỊCH VỤ
            </p>
          </div>

          <form id="booking-form" class="mt-6 space-y-8">
            <div class="space-y-4">
              <div class="grid gap-4 md:grid-cols-2">
                <div class="space-y-4">
                  <div class="flex flex-col gap-1">
                    <label class="text-sm font-medium text-brand-blue">
                      Cơ sở tiêm chủng <span class="text-red-500">*</span>
                    </label>
                    <select
                      name="facility"
                      required
                      class="h-11 md:h-12 w-full rounded-xl border border-slate-200 bg-[#F1FAFF] px-3 text-xs md:text-sm text-slate-700 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    >
                      <option value="">Chọn cơ sở tiêm chủng</option>
                      <option value="co-so-1">
                        Cơ sở 1: Số nhà 355, Đại lộ Trần Hưng Đạo, P. Cam Đường
                      </option>
                      <option value="co-so-2">
                        Cơ sở 2: 181 Đ. Cách Mạng Tháng 8, Xã Bảo Thắng
                      </option>
                      <option value="co-so-3">
                        Cơ sở 3: Số 14 Lê Quý Đôn, Phường Lào Cai (CIC)
                      </option>
                    </select>
                  </div>

                  <div class="flex flex-col gap-1">
                    <label class="text-sm font-medium text-brand-blue">
                      Dịch vụ sử dụng <span class="text-red-500">*</span>
                    </label>
                    <select
                      name="serviceType"
                      required
                      class="h-11 md:h-12 w-full rounded-xl border border-slate-200 bg-[#F1FAFF] px-3 text-sm text-slate-700 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    >
                      <option value="">Chọn dịch vụ sử dụng</option>
                      <option value="tre-em">Trẻ em</option>
                      <option value="phu-nu-mang-thai">Phụ nữ mang thai</option>
                      <option value="nguoi-truong-thanh">
                        Người trưởng thành
                      </option>
                      <option value="boi-thuy-lieu">Bơi thuỷ liệu</option>
                    </select>
                  </div>
                </div>

                <div class="space-y-3">
                  <div class="grid gap-4 md:grid-cols-2">
                    <div class="flex flex-col gap-1">
                      <label class="text-sm font-medium text-brand-blue">
                        Chọn ngày <span class="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        name="date"
                        required
                        class="h-11 md:h-12 w-full rounded-xl border border-slate-200 bg-[#F1FAFF] px-3 text-sm text-slate-700 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                      />
                    </div>

                    <div class="flex flex-col gap-1">
                      <label class="text-sm font-medium text-brand-blue">
                        Chọn giờ <span class="text-red-500">*</span>
                      </label>
                      <input
                        type="time"
                        name="time"
                        required
                        class="h-11 md:h-12 w-full rounded-xl border border-slate-200 bg-[#F1FAFF] px-3 text-sm text-slate-700 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                      />
                    </div>
                  </div>
                  <div>
                    <p class="text-xs md:text-sm text-slate-500 mt-5 md:mt-11">
                      Lưu ý: Thời gian trên chỉ là thời gian dự kiến, tổng đài
                      sẽ liên hệ xác nhận thời gian chính xác tới quý khách sau
                      khi quý khách đặt hẹn.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div class="border-t border-slate-100 pt-6 md:pt-8 space-y-4">
              <h3 class="text-base md:text-lg font-semibold text-brand-blue">
                THÔNG TIN NGƯỜI ĐĂNG KÝ
              </h3>

              <div class="space-y-4">
                <div class="grid gap-4 md:grid-cols-2">
                  <div class="flex flex-col gap-1 md:col-span-2">
                    <label class="text-sm font-medium text-brand-blue">
                      Họ và tên (Người sử dụng dịch vụ)
                      <span class="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="Nhập họ và tên"
                      class="h-11 md:h-12 w-full rounded-xl border border-slate-200 bg-[#F1FAFF] px-3 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>

                  <div class="flex flex-col gap-1">
                    <label class="text-sm font-medium text-brand-blue">
                      Giới tính (Người sử dụng dịch vụ)
                      <span class="text-red-500">*</span>
                    </label>
                    <select
                      name="gender"
                      required
                      class="h-11 md:h-12 w-full rounded-xl border border-slate-200 bg-[#F1FAFF] px-3 text-sm text-slate-700 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    >
                      <option value="">Chọn giới tính</option>
                      <option value="male">Nam</option>
                      <option value="female">Nữ</option>
                      <option value="other">Khác</option>
                    </select>
                  </div>

                  <div class="flex flex-col gap-1">
                    <label class="text-sm font-medium text-brand-blue">
                      Ngày tháng năm sinh (Người sử dụng dịch vụ)
                      <span class="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      name="dob"
                      required
                      class="h-11 md:h-12 w-full rounded-xl border border-slate-200 bg-[#F1FAFF] px-3 text-sm text-slate-700 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>
                </div>

                <div class="flex flex-col gap-1">
                  <label class="text-sm font-medium text-brand-blue">
                    Số điện thoại <span class="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Nhập số điện thoại"
                    class="h-11 md:h-12 w-full rounded-xl border border-slate-200 bg-[#F1FAFF] px-3 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                <div class="flex flex-col gap-1">
                  <label class="text-sm font-medium text-brand-blue">
                    Địa chỉ (Quý khách ghi địa chỉ mới)
                  </label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Nhập địa chỉ"
                    class="h-11 md:h-12 w-full rounded-xl border border-slate-200 bg-[#F1FAFF] px-3 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                <p class="text-xs md:text-sm text-slate-500">
                  Lưu ý: Quý khách cần cung cấp căn cước công dân khi sử dụng
                  dịch vụ tại trung tâm.
                </p>
              </div>
            </div>

            <div
              class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-2"
            >
              <label
                class="flex items-start gap-2 text-xs md:text-sm text-slate-600"
              >
                <input
                  type="checkbox"
                  name="agree"
                  required
                  class="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-orange focus:ring-brand-orange"
                />
                <span>
                  Tôi đã đọc và xác nhận điều khoản dịch vụ của trung tâm
                  <span class="text-red-500">*</span>
                </span>
              </label>

              <div class="flex justify-center md:justify-end">
                <button
                  type="submit"
                  class="inline-flex items-center justify-center rounded-full bg-brand-orange px-7 md:px-10 py-2.5 md:py-3 text-sm md:text-base font-semibold text-white shadow-md shadow-brand-orange/30 hover:bg-[#e25f1f] focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 focus:ring-offset-white transition"
                >
                  Gửi thông tin
                  <span class="ml-1.5 text-lg md:text-xl">»</span>
                </button>
              </div>
            </div>

            <p
              data-status
              class="text-sm mt-2 min-h-[1.25rem] text-slate-500"
            ></p>
          </form>
        </div>
      </div>
    </section>
  `;

  const form = root.querySelector("#booking-form");
  const statusEl = root.querySelector("[data-status]");
  const dateInput = form ? form.querySelector('input[name="date"]') : null;
  const dobInput = form ? form.querySelector('input[name="dob"]') : null;

  if (!form) return;

  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  const todayStr = `${year}-${month}-${day}`;

  if (dateInput) {
    dateInput.min = todayStr;
  }

  if (dobInput) {
    dobInput.max = todayStr;
  }

  async function submitBooking(payload) {
    const apiUrl = "https://chinh.thuevestnam.com/api/mail/booking";
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error("API error");
    }
    return response.json();

    // return new Promise((resolve) => {
    //   setTimeout(() => resolve({ ok: true }), 800);
    // });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!statusEl) return;

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    statusEl.textContent = "Đang gửi thông tin đặt lịch...";
    statusEl.className =
      "text-sm mt-2 min-h-[1.25rem] text-slate-500";

    try {
      await submitBooking(payload);
      statusEl.textContent =
        "Đặt lịch hẹn thành công! Chúng tôi sẽ liên hệ xác nhận trong thời gian sớm nhất.";
      statusEl.className =
        "text-sm mt-2 min-h-[1.25rem] text-emerald-600";
      form.reset();
    } catch (error) {
      statusEl.textContent =
        "Có lỗi xảy ra khi gửi thông tin. Vui lòng thử lại sau.";
      statusEl.className =
        "text-sm mt-2 min-h-[1.25rem] text-red-600";
      // eslint-disable-next-line no-console
      console.error(error);
    }
  });
}