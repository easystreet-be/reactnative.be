const paths = {
  next: "M4 12h16m-7-7 7 7-7 7",
  previous: "M20 12H4m7-7-7 7 7 7",
  external: "M5 19 19 5M6 5h13v13",
  add: "M12 4v16M4 12h16",
};
export default function Icon({ name = "next" }: { name?: keyof typeof paths }) {
  return (
    <svg
      className="icon"
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
