"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useInView } from "framer-motion";
import { WelcomeAnimation } from "./IntroAnimation";
import { useScrollTo } from "hooks";
import { useMediaQuery } from "utils";
import { Motion } from "components/motion";

export function WelcomeSection() {
	const introRef = useRef(null);
	const { scrollToEl } = useScrollTo();
	const isTabletUp = useMediaQuery("min-width: 768px");

	let [count, setCount] = useState(0);
	const [text] = useState([
		"build Flutter apps for Android/iOS",
		"train ML models to solve real world problems",
		"build Swift app for iOS",
		"develop websites using Next.js"
	]);

	const onClick = (e) => scrollToEl(e);

	useEffect(() => {
		let interval = setInterval(() => {
			setCount(count + 1);

			if (count === 3) {
				setCount(0);
			}
		}, 2000);

		return () => clearInterval(interval);
	}, [count]);

	return (
		<section id="intro" className="section" ref={introRef}>
			<div className="grid grid-cols-1 md:grid-cols-[1fr_0.5fr] lg:grid-cols-[1fr_0.7fr] gap-4 items-center">
				<Motion>
					<div className="py-5 md:py-10">
						<h1 tabIndex="0" className="text-3xl md:text-5xl xl:text-6xl font-bold">
							<p>
								Hi, I&apos;m <mark>Arnav</mark> a <mark>passionate</mark> Software Developer.
							</p>
						</h1>

						<div className="mt-3 relative flex flex-col overflow-hidden">
							<p className="text-[17px] md:text-2xl transform-none opacity-100">
								I
								<span
									className="absolute flex flex-col transition-all duration-500 ease-in-expo"
									style={{
										top:
											count === 0
												? "0"
												: count === 1
												? "-100%"
												: count === 2
												? "-200%"
												: count === 3
												? "-300%"
												: "0",
										left: "13px"
									}}
								>
									{text.map((element) => (
										<TextElement key={element} element={element} />
									))}
								</span>
							</p>
						</div>

						<p tabIndex="0" className="mt-3 mb-10 text-gray-500 text-xl">
							Stick around to see some of my work.
						</p>
						<Link
							href="#projects"
							onClick={onClick}
							tabIndex="0"
							className="btn"
							aria-label="Latest projects"
						>
							See my latest projects
						</Link>
					</div>
				</Motion>

				{isTabletUp && <WelcomeAnimation />}
			</div>
		</section>
	);
}

function TextElement({ element }) {
	const firstWord = <b>{element.split(" ").at(0)}</b>;
	const restWords = element.split(" ").slice(1).join(" ");

	return (
		<span tabIndex="0" className="text-[17px] md:text-2xl">
			{firstWord} {restWords}
		</span>
	);
}
