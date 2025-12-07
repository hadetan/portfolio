"use client";

import {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
  Ref,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type RevealProps<T extends ElementType> = {
  as?: T;
  delay?: number;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function Reveal<T extends ElementType = "div">({
  as,
  delay = 0,
  children,
  className,
  style,
  ...rest
}: RevealProps<T>) {
  const Component = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  const composedClassName = useMemo(() => {
    return ["reveal", isVisible && "reveal-visible", className]
      .filter(Boolean)
      .join(" ");
  }, [isVisible, className]);

  const transitionDelay = delay ? `${delay}ms` : undefined;

  return (
    <Component
      ref={ref as unknown as Ref<HTMLElement>}
      className={composedClassName}
      style={{ ...style, transitionDelay: style?.transitionDelay ?? transitionDelay }}
      {...(rest as ComponentPropsWithoutRef<T>)}
    >
      {children}
    </Component>
  );
}
