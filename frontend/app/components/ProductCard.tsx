// import Link from "next/link";

// type ProductCardProps = {
//   id: number;
//   name: string;
//   imageUrl?: string;
// };

// export default function ProductCard({ id, name, imageUrl }: ProductCardProps) {
//   return (
//     <Link
//       href={`/products/${id}`}
//       className="flex flex-col items-center gap-2 rounded-lg bg-white p-3 active:opacity-80"
//     >
//       <div className="h-24 w-full rounded bg-placeholder overflow-hidden">
//         {imageUrl && <img src={imageUrl} alt={name} className="h-full w-full object-cover" />}
//       </div>

//       <p className="text-center text-sm text-text-base">{name}</p>
//     </Link>
//   );
// }

import Link from "next/link";

type ProductCardProps = {
  id: number;
  name: string;
  imageUrl?: string;
};

export default function ProductCard({ id, name, imageUrl }: ProductCardProps) {
  return (
    <Link
      href={`/products/${id}`}
      className="
        flex
        flex-col
        items-center
        gap-2
        rounded-lg
        bg-white
        p-3
        shadow-md
        transition
        duration-200
        ease-out
        hover:shadow-lg
        hover:-translate-y-0.5
        active:opacity-80
      "
    >
      <div className="h-24 w-full rounded bg-placeholder overflow-hidden">
        {imageUrl && <img src={imageUrl} alt={name} className="h-full w-full object-cover" />}
      </div>

      <p className="text-center text-sm text-text-base">{name}</p>
    </Link>
  );
}
