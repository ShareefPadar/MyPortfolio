import React from "react";

const MDXComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="font-display text-2xl md:text-3xl font-bold text-coffee mt-12 mb-6 pt-4 border-t-[3px] border-clay border-double break-inside-avoid"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="font-display text-lg md:text-xl font-bold text-coffee mt-8 mb-3 break-inside-avoid"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className="font-sans text-sm md:text-[15px] font-light text-leather leading-[1.75] mb-4 break-inside-avoid"
      {...props}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="space-y-2 mb-6 pl-0 list-none break-inside-avoid" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="space-y-2 mb-6 pl-0 list-decimal list-inside break-inside-avoid" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li
      className="font-sans text-sm md:text-[15px] font-light text-leather leading-[1.75] before:content-['—'] before:text-peach before:mr-2"
      {...props}
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-medium text-coffee" {...props} />
  ),
  em: (props: React.HTMLAttributes<HTMLElement>) => (
    <em className="italic text-maroon" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-8 px-6 py-5 border-l-[3px] border-peach bg-coffee/5 break-inside-avoid font-display text-lg italic text-coffee"
      {...props}
    />
  ),
  hr: () => (
    <hr className="border-0 border-t-[3px] border-b-[3px] border-clay border-double my-10 break-inside-avoid" />
  ),
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <figure className="my-8 break-inside-avoid">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="w-full border border-clay/40" alt={props.alt ?? ""} {...props} />
      {props.alt && (
        <figcaption className="mt-2 font-typewriter text-[10px] uppercase tracking-[0.12em] text-leather">
          {props.alt}
        </figcaption>
      )}
    </figure>
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="bg-clay/30 text-coffee px-1.5 py-0.5 text-xs font-typewriter"
      {...props}
    />
  ),
};

export default MDXComponents;
