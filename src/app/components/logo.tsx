export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width="200"
      height="200"
      {...props}
    >
      <g strokeWidth="8">
        <circle cx="100" cy="100" r="80" fill="none" stroke="#F97316" />
        <path d="M20 90H80" stroke="#F97316" strokeLinecap="round" />
        <path d="M20 100H90" stroke="#F97316" strokeLinecap="round" />
        <path d="M20 110H80" stroke="#F97316" strokeLinecap="round" />
      </g>
      <g fill="#3B82F6" stroke="#3B82F6" strokeWidth="2">
        <path d="M90 80h60l-10 40H95z" />
        <circle cx="105" cy="135" r="8" />
        <circle cx="145" cy="135" r="8" />
        <path d="M80 80l-15-20h25" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M135 100l5 8-12 5z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="1" />
      </g>
    </svg>
  );