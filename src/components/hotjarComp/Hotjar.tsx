"use client";

import { useEffect } from "react";
import { hotjar } from "react-hotjar";

export default function Hotjar() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      hotjar.initialize({id:5346635,  sv:6});
    }
  }, []);

  return null; // This component does not render anything
}
