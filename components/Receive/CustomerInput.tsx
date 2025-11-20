import Image from "next/image";
import searchIcon from "/assets/icon_search.png";

export default function CustomerInput() {
  return (
    <div className="relative flex w-[955px] items-center mobile:mx-[auto] mobile:w-[327px] tablet:mx-[auto] tablet:w-[600px] tablet:px-[10px] tablet:py-[12px]">
      <Image
        className="absolute left-[18px]"
        width={36}
        height={36}
        src={searchIcon}
        alt="search"
      />
      <input
        className="h-[64px] w-full rounded-[16px] border-none bg-color-background-200 pl-[60px] pr-[24px] text-[16px] font-normal leading-[32px] text-color-gray-400"
        placeholder="어떤 고객님을 찾고 계세요?"
        type="text"
      />
    </div>
  );
}
