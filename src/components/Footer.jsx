import { Github, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-netflix-gray bg-netflix-black py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col items-center gap-8 md:gap-10">
          <div className="flex gap-6 md:gap-8">
            <a
              href="#"
              className="text-netflix-light-gray hover:text-white transition-colors duration-200 hover:scale-110 transform"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6 md:h-7 md:w-7" />
            </a>
            <a
              href="#"
              className="text-netflix-light-gray hover:text-white transition-colors duration-200 hover:scale-110 transform"
              aria-label="Twitter"
            >
              <Twitter className="h-6 w-6 md:h-7 md:w-7" />
            </a>
            <a
              href="#"
              className="text-netflix-light-gray hover:text-white transition-colors duration-200 hover:scale-110 transform"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6 md:h-7 md:w-7" />
            </a>
            <a
              href="#"
              className="text-netflix-light-gray hover:text-white transition-colors duration-200 hover:scale-110 transform"
              aria-label="YouTube"
            >
              <Youtube className="h-6 w-6 md:h-7 md:w-7" />
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm md:text-base text-netflix-light-gray">
            <a href="#" className="hover:text-white transition-colors duration-200">
              Audio Description
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200">
              Help Center
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200">
              Gift Cards
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200">
              Media Center
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200">
              Terms of Use
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200">
              Privacy
            </a>
          </div>

          <p className="text-sm md:text-base text-netflix-light-gray">
            © 2025 MOVIEBOX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
