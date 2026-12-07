type Props = React.SVGProps<SVGSVGElement>;

export const TypesIcon = (props: Props) => (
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
        <line x1="4" y1="4" x2="15" y2="15" />
        <line x1="13" y1="17" x2="17" y2="13" />
        <line x1="15" y1="15" x2="19" y2="19" />
        <circle cx="20" cy="20" r="1" />

        <line x1="20" y1="4" x2="9" y2="15" />
        <line x1="7" y1="13" x2="11" y2="17" />
        <line x1="9" y1="15" x2="5" y2="19" />
        <circle cx="4" cy="20" r="1" />
    </svg>
);