export default function Services(targetId = "services") {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = `
    <section class="hidden lg:block w-full bg-sky-100 py-12">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Title -->
        <h2
          class="text-xl md:text-3xl font-bold text-center text-blue-900 uppercase mb-10 tracking-wide"
        >
          Các dịch vụ của trung tâm
        </h2>

        <!-- Chia đều 2-1 cho mobile, 3-1 cho desktop -->
        <div class="flex flex-col lg:flex-row gap-6">
          <!-- Cards 1-3: 2/3 width trên mobile/tablet, 8/12 desktop -->
          <div class="w-full lg:w-8/12 grid grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Card 1 -->
            <div
              class="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition"
            >
              <a href="boi-thuy-lieu-baby-float.html">
                <div class="h-56 overflow-hidden">
                  <img
                    src="/images/1/2.jpg"
                    alt="Bơi thủy liệu Baby Float"
                    class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div class="bg-white text-center py-4">
                  <h3
                    class="text-blue-900 font-semibold uppercase text-sm md:text-base"
                  >
                    Bơi thủy liệu Baby Float
                  </h3>
                </div>
              </a>
            </div>
            <!-- Card 2 -->
            <div
              class="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition"
            >
              <a href="tiem-chung-tre-em.html">
                <div class="h-56 overflow-hidden">
                  <img
                    src="/images/1/3.jpg"
                    alt="Tiêm chủng trẻ em"
                    class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div class="bg-white text-center py-4">
                  <h3
                    class="text-blue-900 font-semibold uppercase text-sm md:text-base"
                  >
                    Tiêm chủng trẻ em
                  </h3>
                </div>
              </a>
            </div>
            <!-- Card 3 -->
            <div
              class="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition col-span-1"
            >
              <a href="tiem-chung-me-bau.html">
                <div class="h-56 overflow-hidden">
                  <img
                    src="/images/1/4.jpg"
                    alt="Tiêm chủng mẹ bầu"
                    class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div class="bg-white text-center py-4">
                  <h3
                    class="text-blue-900 font-semibold uppercase text-sm md:text-base"
                  >
                    Tiêm chủng mẹ bầu
                  </h3>
                </div>
              </a>
            </div>
          </div>
          <!-- Card 4: 1/3 width trên mobile/tablet, 4/12 desktop -->
          <div class="w-full lg:w-4/12 flex col-span-1">
            <div
              class="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition relative flex-1 flex flex-col"
            >
              <a href="tiem-chung-nguoi-lon.html">
                <div class="h-56 overflow-hidden">
                  <img
                    src="/images/1/5.jpg"
                    alt="Tiêm chủng người trưởng thành"
                    class="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div
                  class="absolute bottom-0 w-full bg-white backdrop-blur text-center py-4"
                >
                  <h3
                    class="text-blue-900 font-semibold uppercase text-sm md:text-base"
                  >
                    Tiêm chủng cho người trưởng thành
                  </h3>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="block lg:hidden w-full bg-sky-100 py-12">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Title -->
        <h2
          class="text-xl md:text-4xl font-bold text-center text-blue-900 uppercase mb-10 tracking-wide"
        >
          Các dịch vụ của trung tâm
        </h2>

        <!-- Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Card 1 -->
          <div
            class="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition"
          >
            <a href="boi-thuy-lieu-baby-float.html">
              <div class="h-56 overflow-hidden">
                <img
                  src="/images/1/2.jpg"
                  alt="Bơi thủy liệu Baby Float"
                  class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div class="bg-white text-center py-4">
                <h3
                  class="text-blue-900 font-semibold uppercase text-sm md:text-base"
                >
                  Bơi thủy liệu Baby Float
                </h3>
              </div>
            </a>
          </div>

          <!-- Card 2 -->
          <div
            class="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition"
          >
            <a href="tiem-chung-tre-em.html">
              <div class="h-56 overflow-hidden">
                <img
                  src="/images/1/3.jpg"
                  alt="Tiêm chủng trẻ em"
                  class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div class="bg-white text-center py-4">
                <h3
                  class="text-blue-900 font-semibold uppercase text-sm md:text-base"
                >
                  Tiêm chủng trẻ em
                </h3>
              </div>
            </a>
          </div>

          <!-- Card 3 -->
          <div
            class="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition"
          >
            <a href="tiem-chung-me-bau.html">
              <div class="h-56 overflow-hidden">
                <img
                  src="/images/1/4.jpg"
                  alt="Tiêm chủng mẹ bầu"
                  class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div class="bg-white text-center py-4">
                <h3
                  class="text-blue-900 font-semibold uppercase text-sm md:text-base"
                >
                  Tiêm chủng mẹ bầu
                </h3>
              </div>
            </a>
          </div>

          <!-- Card 4 -->
          <div
            class="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition relative"
          >
            <a href="tiem-chung-nguoi-lon.html">
              <div class="h-56 overflow-hidden">
                <img
                  src="/images/1/5.jpg"
                  alt="Tiêm chủng người trưởng thành"
                  class="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-500"
                />
              </div>
              <div
                class="absolute bottom-0 w-full bg-white backdrop-blur text-center py-4"
              >
                <h3
                  class="text-blue-900 font-semibold uppercase text-sm md:text-base"
                >
                  Tiêm chủng cho người trưởng thành
                </h3>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}
