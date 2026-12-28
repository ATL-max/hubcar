import { assetUrl } from "../utils/assetUrl";

const logoSizes = {
  sm: "w-40 xl:w-44",
  md: "w-[264px]",
  xl: "w-[480px]",
};

export default function Logo({ size = "md" }: { size?: keyof typeof logoSizes }) {
  return (
    <img
      src={assetUrl("images/carhub54.svg")}
      alt="CarHub 54"
      width={582}
      height={170}
      className={`block h-auto max-w-full select-none ${logoSizes[size]}`}
    />
  );
}
