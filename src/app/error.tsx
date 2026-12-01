'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <main className="pt-150 pb-130">
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-lg-7">
            <span className="category-tag mb-4">
              <span className="dot" /> Unexpected Error
            </span>
            <h1 className="fz-ds-1 fw-900 lh-1 mb-4">Something went wrong</h1>
            <p className="fz-font-xl neutral-500 mb-5">
              We hit an unexpected issue while rendering this view. Please try again or return to the Nexa homepage.
            </p>
            <div className="d-inline-flex flex-wrap justify-content-center gap-3">
              <button type="button" onClick={reset} className="at-btn border-0">
                <span>
                  <span className="text-1">Try Again</span>
                  <span className="text-2">Try Again</span>
                </span>
              </button>
              <Link href="/" className="at-btn">
                <span>
                  <span className="text-1">Back to Home</span>
                  <span className="text-2">Back to Home</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
