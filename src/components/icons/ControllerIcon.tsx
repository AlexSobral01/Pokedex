type Props = React.SVGProps<SVGSVGElement>;

export const ControllerIcon = (props: Props) => (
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
        <path d="M17.3 5H6.7a4 4 0 0 0-3.98 3.59c-.08.52-.6 5.09-.7 6.6A3 3 0 0 0 5 18.8c1 0 1.5-.45 2-1l1.3-1.4a2 2 0 0 1 1.46-.6h4.48a2 2 0 0 1 1.46.6l1.3 1.4c.5.55 1 1 2 1a3 3 0 0 0 2.98-3.61c-.1-1.51-.62-6.08-.7-6.6A4 4 0 0 0 17.3 5Z" />
        <line x1="7" y1="11" x2="11" y2="11" />
        <line x1="9" y1="9" x2="9" y2="13" />
        <circle cx="15.5" cy="10.5" r="0.75" fill="currentColor" stroke="none" />
        <circle cx="17.5" cy="12.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
);