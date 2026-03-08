"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    setTimeout(() => (window.location.href = "/login"), 2000);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <p>Welcome to my Todo App List</p>
    </div>
  );
}
