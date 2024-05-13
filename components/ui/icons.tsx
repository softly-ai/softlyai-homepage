import {
  ArrowUp,
  ArrowUpRight,
  Brain,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  File,
  FileCheck2,
  FolderSearch,
  Import,
  LineChart,
  Link,
  Loader,
  LucideProps,
  Menu,
  Milestone,
  PawPrint,
  Send,
  Verified,
  X,
} from "lucide-react";

export const Icons = {
  award: (props: LucideProps) => (
    <svg
      {...props}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M16 18.6667C20.4183 18.6667 24 15.085 24 10.6667C24 6.24841 20.4183 2.66669 16 2.66669C11.5817 2.66669 8 6.24841 8 10.6667C8 15.085 11.5817 18.6667 16 18.6667Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.636 17.1866L22.6667 29.3333L16 25.3333L9.33337 29.3333L11.364 17.1866"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  link: Link,
  edit: (props: LucideProps) => (
    <svg
      {...props}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M10 16.6667H17.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.75 2.91666C14.0815 2.58514 14.5312 2.3989 15 2.3989C15.2321 2.3989 15.462 2.44462 15.6765 2.53346C15.891 2.6223 16.0858 2.75251 16.25 2.91666C16.4142 3.08081 16.5444 3.27569 16.6332 3.49017C16.722 3.70464 16.7678 3.93452 16.7678 4.16666C16.7678 4.39881 16.722 4.62868 16.6332 4.84316C16.5444 5.05763 16.4142 5.25251 16.25 5.41666L5.83333 15.8333L2.5 16.6667L3.33333 13.3333L13.75 2.91666Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  headphones: (props: LucideProps) => (
    <svg
      {...props}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M2.5 15V10C2.5 8.01088 3.29018 6.10322 4.6967 4.6967C6.10322 3.29018 8.01088 2.5 10 2.5C11.9891 2.5 13.8968 3.29018 15.3033 4.6967C16.7098 6.10322 17.5 8.01088 17.5 10V15"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H15C14.558 17.5 14.134 17.3244 13.8215 17.0118C13.5089 16.6993 13.3333 16.2754 13.3333 15.8333V13.3333C13.3333 12.8913 13.5089 12.4674 13.8215 12.1548C14.134 11.8423 14.558 11.6667 15 11.6667H17.5V15.8333ZM2.5 15.8333C2.5 16.2754 2.67559 16.6993 2.98816 17.0118C3.30072 17.3244 3.72464 17.5 4.16667 17.5H5C5.44203 17.5 5.86595 17.3244 6.17851 17.0118C6.49107 16.6993 6.66667 16.2754 6.66667 15.8333V13.3333C6.66667 12.8913 6.49107 12.4674 6.17851 12.1548C5.86595 11.8423 5.44203 11.6667 5 11.6667H2.5V15.8333Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  cornerUpRight: (props: LucideProps) => (
    <svg
      {...props}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M12.5 11.6667L16.6667 7.50001L12.5 3.33334"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.33337 16.6667V10.8333C3.33337 9.94928 3.68456 9.10143 4.30968 8.47631C4.93481 7.85119 5.78265 7.5 6.66671 7.5H16.6667"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  calendarCheck: (props: LucideProps) => (
    <svg
      {...props}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M15.8333 3.33334H4.16667C3.24619 3.33334 2.5 4.07954 2.5 5.00001V16.6667C2.5 17.5872 3.24619 18.3333 4.16667 18.3333H15.8333C16.7538 18.3333 17.5 17.5872 17.5 16.6667V5.00001C17.5 4.07954 16.7538 3.33334 15.8333 3.33334Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.3334 1.66666V4.99999"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.66663 1.66666V4.99999"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 8.33334H17.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 13.3333L9.16667 15L12.5 11.6667"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  databaseBackup: (props: LucideProps) => (
    <svg
      {...props}
      width="33"
      height="32"
      viewBox="0 0 33 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M16.6666 10.6667C23.294 10.6667 28.6666 8.87581 28.6666 6.66667C28.6666 4.45753 23.294 2.66667 16.6666 2.66667C10.0392 2.66667 4.66663 4.45753 4.66663 6.66667C4.66663 8.87581 10.0392 10.6667 16.6666 10.6667Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.66663 16C4.66471 16.7455 5.28789 17.4764 6.46587 18.1102C7.64385 18.7439 9.32973 19.2553 11.3333 19.5867"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28.6666 12.4V6.66667"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.66663 6.66667V25.3333C4.66578 26.1983 5.50599 27.04 7.06129 27.7323C8.61659 28.4246 10.8032 28.9302 13.2933 29.1733"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.6666 16V21.3333H22"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 26.6667C18.8395 27.786 20.0099 28.6129 21.3455 29.0301C22.6811 29.4473 24.1141 29.4337 25.4415 28.9912C26.7689 28.5488 27.9234 27.6998 28.7416 26.5647C29.5597 25.4296 30 24.0659 30 22.6667C30 21.0754 29.3678 19.5492 28.2426 18.424C27.1174 17.2988 25.5913 16.6667 24 16.6667C22.2266 16.6667 20.6133 17.3867 19.4533 18.5467L16.6666 21.3333"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  brain: Brain,
  externalLink: (props: LucideProps) => (
    <svg
      {...props}
      width="15"
      height="14"
      viewBox="0 0 15 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M11 7.58333V11.0833C11 11.3928 10.8771 11.6895 10.6583 11.9083C10.4395 12.1271 10.1428 12.25 9.83333 12.25H3.41667C3.10725 12.25 2.8105 12.1271 2.59171 11.9083C2.37292 11.6895 2.25 11.3928 2.25 11.0833V4.66667C2.25 4.35725 2.37292 4.0605 2.59171 3.84171C2.8105 3.62292 3.10725 3.5 3.41667 3.5H6.91667"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.25 1.75H12.75V5.25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.33325 8.16667L12.7499 1.75"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  folderSearch: FolderSearch,
  paw: PawPrint,
  chart: LineChart,
  spinner: Loader,
  arrowRight: (props: LucideProps) => (
    <svg
      {...props}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M2.91675 7H11.0834"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 2.91669L11.0833 7.00002L7 11.0834"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  file: File,
  fileUp: (props: LucideProps) => (
    <svg
      {...props}
      width="33"
      height="32"
      viewBox="0 0 33 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M20.3334 2.66667H8.33338C7.62614 2.66667 6.94786 2.94762 6.44777 3.44772C5.94767 3.94782 5.66672 4.62609 5.66672 5.33334V26.6667C5.66672 27.3739 5.94767 28.0522 6.44777 28.5523C6.94786 29.0524 7.62614 29.3333 8.33338 29.3333H24.3334C25.0406 29.3333 25.7189 29.0524 26.219 28.5523C26.7191 28.0522 27.0001 27.3739 27.0001 26.6667V9.33334L20.3334 2.66667Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 2.66667V8.00001C19 8.70725 19.281 9.38553 19.7811 9.88562C20.2812 10.3857 20.9595 10.6667 21.6667 10.6667H27"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.3334 16V24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.3334 20L16.3334 16L12.3334 20"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  import: Import,
  send: Send,
  growth: LineChart,
  helpful: Milestone,
  excellence: Verified,
  arrowUp: ArrowUp,
  arrowUpRight: ArrowUpRight,
  fileCheck2: FileCheck2,
  workflow: (props: LucideProps) => (
    <svg
      {...props}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M12 4H6.66667C5.19391 4 4 5.19391 4 6.66667V12C4 13.4728 5.19391 14.6667 6.66667 14.6667H12C13.4728 14.6667 14.6667 13.4728 14.6667 12V6.66667C14.6667 5.19391 13.4728 4 12 4Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.33331 14.6667V20C9.33331 20.7072 9.61426 21.3855 10.1144 21.8856C10.6145 22.3857 11.2927 22.6667 12 22.6667H17.3333"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.3333 17.3333H20C18.5272 17.3333 17.3333 18.5272 17.3333 20V25.3333C17.3333 26.8061 18.5272 28 20 28H25.3333C26.8061 28 28 26.8061 28 25.3333V20C28 18.5272 26.8061 17.3333 25.3333 17.3333Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  menu: Menu,
  chevronDown: (props: LucideProps) => (
    <svg
      {...props}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M3.5 5.25L7 8.75L10.5 5.25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  close: X,
  doubleCheck: CheckCheck,
  shield: (props: LucideProps) => (
    <svg
      {...props}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M16 29.3334C16 29.3334 26.6667 24 26.6667 16V6.66669L16 2.66669L5.33337 6.66669V16C5.33337 24 16 29.3334 16 29.3334Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  logo: (props: LucideProps) => (
    <svg
      {...props}
      width="998"
      height="363"
      viewBox="0 0 998 363"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M196.152 196H132.152V132C132.152 96.6537 160.805 68 196.152 68C231.498 68 260.152 96.6537 260.152 132C260.152 167.346 231.498 196 196.152 196Z"
        fill="#19C4B3"
      />
      <path
        d="M132.152 132H196.152V196C196.152 231.346 167.498 260 132.152 260C96.8055 260 68.1516 231.346 68.1516 196C68.1516 160.654 96.8054 132 132.152 132Z"
        fill="#353535"
      />
      <path d="M196.152 132H132.152V196H196.152V132Z" fill="#277D74" />
      <path
        d="M302.152 238.541L313.592 216.701C323.471 226.061 342.191 232.561 356.49 232.561C369.23 232.561 377.55 226.581 377.55 218.521C377.55 195.122 306.832 211.501 306.832 164.442C306.832 140.783 327.111 124.403 356.231 124.403C373.91 124.403 392.37 129.343 403.809 139.743L392.37 162.102C382.23 153.262 364.031 148.583 353.37 148.583C342.711 148.583 335.691 153.782 335.691 162.102C335.691 183.682 406.929 170.422 406.929 217.481C406.929 240.36 386.39 257 357.271 257C336.731 257 314.632 249.72 302.152 238.541Z"
        fill="black"
      />
      <path
        d="M540.929 190.961C540.929 228.4 513.782 257 478.807 257C443.833 257 416.929 228.4 416.929 190.961C416.929 153.262 443.833 124.663 478.807 124.663C513.782 124.663 540.929 153.262 540.929 190.961ZM478.807 229.181C498.618 229.181 514.515 212.541 514.515 190.961C514.515 169.122 498.618 152.222 478.807 152.222C458.752 152.222 443.344 169.122 443.344 190.961C443.344 212.541 458.752 229.181 478.807 229.181Z"
        fill="black"
      />
      <path
        d="M621.208 71C626.668 71 632.647 72.019 636.807 73.8033L635.247 99.033C632.907 98.2687 628.487 97.5038 625.367 97.5038C612.628 97.5038 602.228 106.169 602.228 120.441V129.384H635.508V156.398H602.228V255H573.369V156.398H548.929V129.384H573.369V119.166C573.369 88.3292 593.128 71 621.208 71Z"
        fill="black"
      />
      <path
        d="M671.247 207.601V156.943H646.807V129.384H671.247V93.9834H700.106L699.99 129.384H733.269V156.943H699.99L700.106 206.301C700.106 221.121 710.506 229.961 723.245 229.961C726.365 229.961 730.525 229.181 733.125 228.401L734.685 253.88C730.525 255.96 724.546 257 719.086 257C691.006 257 671.247 239.061 671.247 207.601Z"
        fill="black"
      />
      <path d="M781.327 255H752.685V73H781.327V255Z" fill="black" />
      <path
        d="M850.132 250L799.594 129.384H830.793L864.853 215.962L898.911 129.384H930.11L879.748 250C879.748 250 876.716 257.93 872.363 266.637C866.643 278.076 856.086 294.65 834.252 295C810.57 295.368 799.327 280.991 799.327 280.991L810.932 259.767C810.932 259.767 819.203 267.73 828.571 267.342C844.072 267.77 850.132 250 850.132 250Z"
        fill="black"
      />
    </svg>
  ),
  linkedin: (props: LucideProps) => (
    <svg
      {...props}
      width="28"
      height="29"
      viewBox="0 0 28 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22.9338 4.3533H5.06625C4.65913 4.35085 4.26724 4.50791 3.9745 4.79084C3.68175 5.07378 3.51143 5.46009 3.5 5.86705V23.7783C3.50919 24.186 3.67881 24.5736 3.97205 24.857C4.26529 25.1404 4.65847 25.2968 5.06625 25.2921H22.9338C23.3415 25.2968 23.7347 25.1404 24.028 24.857C24.3212 24.5736 24.4908 24.186 24.5 23.7783V5.86705C24.4886 5.46009 24.3182 5.07378 24.0255 4.79084C23.7328 4.50791 23.3409 4.35085 22.9338 4.3533ZM9.72125 22.2121H6.64125V12.2283H9.72125V22.2121ZM8.21625 10.837C7.74336 10.8372 7.28917 10.6524 6.95073 10.3221C6.61228 9.99184 6.41642 9.5423 6.405 9.06955C6.39644 8.82939 6.43743 8.59004 6.52542 8.36641C6.61342 8.14279 6.74652 7.93968 6.91645 7.76975C7.08638 7.59982 7.28949 7.46671 7.51311 7.37872C7.73674 7.29073 7.97609 7.24974 8.21625 7.2583C8.67374 7.29016 9.10211 7.49436 9.41492 7.82971C9.72773 8.16506 9.90169 8.60658 9.90169 9.06518C9.90169 9.52377 9.72773 9.96529 9.41492 10.3006C9.10211 10.636 8.67374 10.8402 8.21625 10.8721V10.837ZM21.42 22.1508H18.375V17.2683C18.375 16.1046 18.375 14.5908 16.7475 14.5908C15.12 14.5908 14.875 15.8683 14.875 17.1545V22.0983H11.76V12.2283H14.665V13.5408H14.7262C15.024 13.0237 15.4582 12.5984 15.9813 12.3114C16.5044 12.0243 17.0964 11.8866 17.6925 11.9133C20.8337 11.9133 21.42 14.0133 21.42 16.6821V22.1508Z"
        fill="currentColor"
      />
    </svg>
  ),
  blog: (props: LucideProps) => (
    <svg
      {...props}
      width="25"
      height="25"
      viewBox="0 0 25 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M23 12.5C23 6.70101 18.299 2 12.5 2C6.70101 2 2 6.70101 2 12.5C2 18.299 6.70101 23 12.5 23C18.299 23 23 18.299 23 12.5ZM13.4286 7H8.7L8.70052 18H13.8258C16.2359 18 17.7 16.6931 17.7 14.9003C17.7 13.3279 16.5483 12.3177 15.1524 12.2721V12.1658C16.4109 11.9075 17.2647 10.9808 17.2725 9.76517C17.2647 8.08646 15.9454 7 13.4286 7ZM14.283 10.373C14.283 11.0715 13.7108 11.4667 12.8949 11.4667L11.5985 11.4672V9.27924H12.9407C13.7264 9.27924 14.283 9.67441 14.283 10.373ZM14.6339 14.5358C14.6339 15.2799 14.1231 15.6829 13.0782 15.6751H11.5985V13.2745H13.124C14.0544 13.2745 14.6339 13.7382 14.6339 14.5358Z"
        fill="currentColor"
      />
    </svg>
  ),
  check: (props: LucideProps) => (
    <svg
      {...props}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="1.5"
    >
      <path
        d="M10 3L4.5 8.5L2 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};
