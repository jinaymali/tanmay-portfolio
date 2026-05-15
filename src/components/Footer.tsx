export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-gray-dark py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
        <div className="text-brand-gray-soft text-xs uppercase tracking-widest font-light">
          &copy; {new Date().getFullYear()} Tanmay Dhamal Portfolio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
