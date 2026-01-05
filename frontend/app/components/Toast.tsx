// export default function Toast({ message, visible }: ToastProps) {
//   return (
//     <div
//       className={`
//         fixed bottom-6 left-1/2 z-50 -translate-x-1/2
//         flex items-center gap-2
//         max-w-[90%]
//         rounded-md px-6 py-4
//         text-base font-medium text-zinc-800
//         shadow-lg
//         backdrop-blur-md
//         bg-accent/20
//         text-center
//         leading-relaxed
//         transition-all duration-300
//         ${visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"}
//       `}
//     >
//       <span className="shrink-0">✅</span>
//       <span className="break-words">{message}</span>
//     </div>
//   );
// }

export default function Toast({ message, visible }: ToastProps) {
  return (
    <div
      className={`
        fixed bottom-6 left-1/2 z-50 -translate-x-1/2
        flex items-center gap-2
        max-w-[90%]
        rounded-md px-8 py-6
        text-base font-medium text-text-base
        shadow-lg
        backdrop-blur-md
        bg-white/30
        text-center
        leading-relaxed
        transition-all duration-300
        ${visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"}
      `}
    >
      <span className="shrink-0">✔</span>
      <span className="break-keep">{message}</span>
    </div>
  );
}
