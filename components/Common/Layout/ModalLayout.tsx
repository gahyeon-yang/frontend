import closeIcon from "/assets/icon_X.svg";
import Image from "next/image";

interface ModalLayoutProps {
  label: string;
  children: React.ReactNode;
  closeModal: () => void;
}
export default function ModalLayout({ label, children, closeModal }: ModalLayoutProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="semibold w-[608px] rounded-2xl bg-white p-8 text-2xl">
        <div className="mb-10 flex items-center justify-between">
          {label}
          <Image
            src={closeIcon}
            alt="닫기"
            width={36}
            height={36}
            onClick={closeModal}
            className="cursor-pointer"
          />
        </div>
        {children}
      </div>
    </div>
  );
}
