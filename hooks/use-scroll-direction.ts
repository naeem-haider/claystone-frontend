"use client";

import { useEffect, useState } from "react";

const SCROLL_THRESHOLD = 80;

export function useScrollDirection() {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isHidden, setIsHidden] = useState(false);

	useEffect(() => {
		let previousScrollY = window.scrollY;

		const handleScroll = () => {
			const currentScrollY = window.scrollY;
			setIsScrolled(currentScrollY > SCROLL_THRESHOLD);
			setIsHidden(currentScrollY > SCROLL_THRESHOLD && currentScrollY > previousScrollY);
			previousScrollY = currentScrollY;
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return { isScrolled, isHidden };
}
