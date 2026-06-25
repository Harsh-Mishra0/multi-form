import React from "react";
import clsx from "clsx";
import Image from "next/image";

interface RadioCardProps {
  title: string;
  price: string;
  bonus?: string;
  iconUrl: string;
  selected: boolean;
  onClick: () => void;
}

export const RadioCard: React.FC<RadioCardProps> = ({
  title,
  price,
  bonus,
  iconUrl,
  selected,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "flex flex-row md:flex-col items-start gap-4 p-4 border rounded-xl cursor-pointer w-full md:w-[138px] md:h-[160px] text-left transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-[#483eff] select-none",
        selected
          ? "border-[#483eff] bg-[#eeeefd]/30 ring-1 ring-[#483eff]"
          : "border-[#d6d9e6] hover:border-[#483eff] bg-white"
      )}
    >
      <div className="flex-shrink-0">
        <Image src={iconUrl} alt={title} width={40} height={40} className="h-10 w-10" />
      </div>
      <div className="flex flex-col justify-end mt-0 md:mt-auto">
        <h3 className="font-bold text-[#022959] text-base font-sans">{title}</h3>
        <p className="text-sm text-[#9699ab] font-medium font-sans mt-1">
          {price}
        </p>
        {bonus && (
          <p className="text-xs text-[#022959] font-medium font-sans mt-1">
            {bonus}
          </p>
        )}
      </div>
    </button>
  );
};
