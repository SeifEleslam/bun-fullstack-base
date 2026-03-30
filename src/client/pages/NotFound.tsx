import React from "react";
import { Link } from "react-router-dom";
import { FileQuestion, MoveLeft } from "lucide-react";

import PageTransition from "../components/shared/PageTransition";

const NotFound = () => {
  return (
    <PageTransition>
      <div className="container-custom flex flex-col items-center justify-center py-32 text-center">
        <div className="bg-surface p-8 rounded-full mb-8 ring-4 ring-brand/20">
          <FileQuestion className="w-20 h-20 text-brand animate-pulse" />
        </div>

        <h1 className="text-8xl font-black text-brand mb-4">404</h1>
        <h2 className="text-3xl font-bold mb-6">Oops! Page not found</h2>
        <p className="text-text-dim max-w-md mx-auto mb-10 leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Don't
          worry, even the fastest runtimes lose a packet sometimes.
        </p>

        <Link to="/" className="btn-primary flex items-center gap-2 px-8 py-3">
          <MoveLeft className="w-5 h-5" />
          Back to Safety
        </Link>
      </div>
    </PageTransition>
  );
};

export default NotFound;
