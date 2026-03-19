export default function Banner(targetId = "banner") {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = `
    <div>
      <img src="/images/7/banner.jpg" alt="Banner">
    </div>
  `;
}