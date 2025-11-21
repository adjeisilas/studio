import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c-5 0-9-4.5-9-10 0-5.5 4-10 9-10s9 4.5 9 10c0 5.5-4 10-9 10z" />
      <path d="M12 2a5 5 0 0 0-5 5c0 1.6.8 3 2 4" />
      <path d="M17 7a5 5 0 0 1-5 5c-1.6 0-3-.8-4-2" />
    </svg>
  ),
  google: (props: SVGProps<SVGSVGElement>) => (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Google</title>
      <path
        fill="currentColor"
        d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.05 1.05-2.86 2.25-5.02 2.25-4.33 0-7.87-3.5-7.87-7.87s3.54-7.87 7.87-7.87c2.6 0 4.38 1.08 5.4 2.02l2.6-2.6C16.83 3.3 14.57 2 12.48 2 7.02 2 3.23 5.72 3.23 10.25s3.79 8.25 9.25 8.25c4.78 0 8.05-3.35 8.05-8.38 0-.58-.06-1.12-.16-1.65H12.48z"
      />
    </svg>
  ),
};
