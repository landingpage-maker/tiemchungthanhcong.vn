export default function Banner(targetId = "banner") {
  const root = document.getElementById(targetId);

  if (!root) return;
  root.innerHTML = `
    <div class="">
      <img class="w-full h-[140px] md:w-full md:h-full" src="/images/6/banner.webp" alt="Banner" />
    </div>
  `;
}