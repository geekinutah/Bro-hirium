export function Crest({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M32 2.6 59 13.4v23.6C59 51.6 47.4 61 32 64 16.6 61 5 51.6 5 37V13.4L32 2.6Z"
        fill="#13261C"
      />
      <path
        d="M32 7.4 54 16.4V37c0 11.2-9.2 18.6-22 21.2C19.2 55.6 10 48.2 10 37V16.4L32 7.4Z"
        fill="none"
        stroke="#C89B3C"
        strokeWidth="1.5"
      />
      <path
        d="M32 18.2c-7.6 0-13 5.6-13 13.2V42h5.6v-10.2c0-4.2 3.3-7.4 7.4-7.4s7.4 3.2 7.4 7.4V42H45v-10.6c0-7.6-5.4-13.2-13-13.2Z"
        fill="#C89B3C"
      />
      <path
        d="M32 33.2c2.4 2.6 3.3 4.8 2.2 7.2-.8 1.6-2 2.3-2.2 2.3s-1.4-.7-2.2-2.3c-1.1-2.4-.2-4.6 2.2-7.2Z"
        fill="#FAF7F2"
      />
    </svg>
  )
}
