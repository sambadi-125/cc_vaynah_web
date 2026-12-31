const paths = {
  people: <><circle cx="12" cy="9" r="2.6" /><path d="M7 19c0-3.2 2-5.2 5-5.2s5 2 5 5.2z" /><circle cx="5" cy="7.6" r="2" /><path d="M1.6 15.4c0-2.6 1.3-4 3.4-4 .8 0 1.5.2 2 .6M22.4 15.400c0-2.6-1.3-4-3.4-4-.8 0-1.5.2-2 .6" /><circle cx="19" cy="7.6" r="2" /></>,
  building: <><path d="M3 9.5 12 4l9 5.500zM5 20h14M3.5 22h17M6 12v6M10 12v6M14 12v6M18 12v6" /></>,
  book: <><path d="M12 6.500C10 5 7 4.5 4 4.800v13.400c3-.3 6 .2 8 1.8 2-1.6 5-2.1 8-1.800V4.800c-3-.3-6 .2-8 1.700zM12 6.500V20" /><path d="M4 7H2v13.500c4-.6 7-.3 10 1.3 3-1.6 6-1.9 10-1.300V7h-2" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 2.500V7M16 2.500V7M8 14h.01M12 14h.01M16 14h.01M8 17.500h.01M12 17.500h.01M16 17.500h.01" /></>,
  pin: <><path d="M12 21.500S5 15 5 9.500a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5.500l3.5 1.5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>,
  arrow: <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

export type IconName = keyof typeof paths;

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
