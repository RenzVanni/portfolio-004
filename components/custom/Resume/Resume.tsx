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

const Resume = ({
  onLoadSuccess,
  pageNumber,
}: {
  onLoadSuccess: ({ numPages }: { numPages: number }) => void;
  pageNumber: number;
}) => {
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
    <Document
      file="/RenzVanni_Bato_CV.pdf"
      onLoadSuccess={onLoadSuccess}
      scale={0.8}
    >
      <Page
        pageNumber={pageNumber}
        renderTextLayer={false}
        renderAnnotationLayer={false}
      />
    </Document>
  );
};

export default Resume;
