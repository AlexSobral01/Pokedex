type Props = React.SVGProps<SVGSVGElement>;

export const MapIcon = (props: Props) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 6.5 8.5 4l7 2.5L21 4v13.5L15.5 20l-7-2.5L3 20V6.5Z" />

      <path d="M8.5 4v13.5M15.5 6.5V20" />

      <path d="M12 13.5s-3-2.6-3-5a3 3 0 1 1 6 0c0 2.4-3 5-3 5Z" />

      <circle cx="12" cy="8.5" r="1" />
    </svg>
);