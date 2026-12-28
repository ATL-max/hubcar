import { assetUrl } from "../utils/assetUrl";

/** Дальний план всего сайта: два механика снимают капот с BMW. Стоит на месте, контент едет поверх. */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <picture>
        <source media="(orientation: portrait)" type="image/avif" srcSet={assetUrl("images/bmw-tall.avif")} />
        <source media="(orientation: portrait)" type="image/webp" srcSet={assetUrl("images/bmw-tall.webp")} />
        <source type="image/avif" srcSet={assetUrl("images/bmw-wide.avif")} />
        <img src={assetUrl("images/bmw-wide.webp")} alt="" fetchPriority="high" decoding="async" />
      </picture>
    </div>
  );
}
