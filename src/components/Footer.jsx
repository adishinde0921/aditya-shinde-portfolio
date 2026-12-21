
import { Star } from "lucide-react";

const roles = [
  "Software Developer",
  "React.js Developer",
  "Frontend Developer",
  "Full Stack Developer",
];

function Footer() {
  return (
    <div className="relative z-20 w-full border-t border-bronze/20 bg-surface/90 px-3 py-4 sm:px-5 sm:py-5 backdrop-blur-md md:px-12">
      <div className="mx-auto grid grid-cols-2 max-w-[1400px] items-center gap-x-2 gap-y-3 sm:flex sm:flex-wrap sm:justify-between">

        {roles.map((role, index) => (
          <div key={role} className="flex min-w-0 items-center justify-center gap-2 sm:gap-5">

            <span className="text-center text-[9px] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors duration-300 hover:text-bronze sm:text-xs sm:tracking-[0.16em]">
              {role}
            </span>

            {index !== roles.length - 1 && (
              <Star
                size={13}
                fill="#AC8968"
                color="#AC8968"
                className="hidden shrink-0 lg:block"
              />
            )}

          </div>
        ))}

      </div>
    </div>
  );
}

export default Footer;
