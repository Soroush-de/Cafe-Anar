import "./staff.css";

export const metadata = {
  title: "پنل سفارش‌ها",
  robots: { index: false, follow: false },
};

export default function StaffLayout({ children }) {
  return <main className="st-app">{children}</main>;
}
