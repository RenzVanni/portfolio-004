"use client";
import dynamic from "next/dynamic";
import React, { useEffect } from "react";

const Document = dynamic(
  () => import("react-pdf").then((mod) => mod.Document),
  { ssr: false }
);

const Page = dynamic(() => import("react-pdf").then((mod) => mod.Page), {
  ssr: false,
});
const Pdf = () => {
  useEffect(() => {
    // pdfjs must be imported INSIDE useEffect
    import("react-pdf").then(({ pdfjs }) => {
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url
      ).toString();
    });
  }, []);
  return (
    <Document file="/RenzVanni_Bato_CV.pdf">
      <Page
        pageNumber={1}
        renderTextLayer={false}
        renderAnnotationLayer={false}
        // width={500}
        height={600}
      />
    </Document>
  );
};

export default Pdf;
