import { XIcon } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

interface ModalLayoutProps {
  label: string;
  children: React.ReactNode;
  closeModal: () => void;
}
export default function ReceiveModalLayout({ label, children, closeModal }: ModalLayoutProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="mobile-tablet::pt-0 fixed inset-0 z-50 flex items-center justify-center overflow-y-scroll bg-black bg-opacity-50 pb-[30px] pt-[100px] mobile:items-end mobile-tablet:pb-0">
      <div className="rounded-2xl bg-white px-[24px] py-[32px] mobile:rounded-b-none mobile:pb-[32px]">
        <div className="bold flex items-center justify-between text-2xl tablet:text-2lg">
          {label}
          <XIcon
            onClick={closeModal}
            className="h-9 w-9 cursor-pointer tablet:h-[24px] tablet:w-[24px]"
          />
        </div>
        {children}
      </div>
    </div>
  );
}
