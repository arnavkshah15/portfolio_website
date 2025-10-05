"use client";

import { useRef } from "react";
import { LazyMotion, domAnimation, useInView } from "framer-motion";

export function Motion({ children, className, delay = 0.5 }) {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true });

	return (
		<div
			ref={ref}
			className={className}
			style={{
				transform: isInView ? "none" : "translateY(50px)",
				opacity: isInView ? 1 : 0,
				transition: `all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) ${delay}s`
			}}
		>
			<LazyMotion features={domAnimation}>{children}</LazyMotion>
		</div>
	);
}