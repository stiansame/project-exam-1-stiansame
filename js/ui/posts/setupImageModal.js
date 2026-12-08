/**
 * Opens the post images in a modal. With more than one image, the reader can
 * step between them with the ‹ › buttons, the arrow keys or a swipe, without closing the modal.
 * The images slide in and out, unless the reader prefers reduced motion.
 */
export function setupImageModal() {
	const postContainer = document.querySelector(".blog");
	const postContent = postContainer.querySelector(".postContent");
	const modal = document.getElementById("imageModal");
	const modalImg = document.getElementById("modalImage");
	const prevButton = modal.querySelector(".modal-prev");
	const nextButton = modal.querySelector(".modal-next");
	const counter = modal.querySelector(".modal-counter");

	let images = [];
	let currentIndex = 0;

	// Open the modal on the clicked image
	postContent.addEventListener("click", (e) => {
		const clickedImage = e.target.closest(".wp-block-image img");
		if (clickedImage) {
			images = Array.from(postContent.querySelectorAll(".wp-block-image img"));
			openModal(images.indexOf(clickedImage));
		}
	});

	prevButton.addEventListener("click", () => slideBy(-1));
	nextButton.addEventListener("click", () => slideBy(1));

	// Swipe: the image follows the finger, and a long enough swipe slides in the next or previous image
	const SWIPE_DISTANCE = 50;
	const SLIDE_MS = 220;
	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
	let touchStartX = 0;
	let touchStartY = 0;
	let dragX = 0;
	let dragging = false;
	let sliding = false;

	modal.addEventListener(
		"touchstart",
		(e) => {
			if (images.length < 2 || sliding) return;
			touchStartX = e.touches[0].clientX;
			touchStartY = e.touches[0].clientY;
			dragX = 0;
			dragging = true;
		},
		{ passive: true }
	);

	modal.addEventListener(
		"touchmove",
		(e) => {
			if (!dragging) return;
			const deltaX = e.touches[0].clientX - touchStartX;
			const deltaY = e.touches[0].clientY - touchStartY;

			// A mostly vertical move is not a swipe
			if (dragX === 0 && Math.abs(deltaY) > Math.abs(deltaX)) return;

			dragX = deltaX;
			modalImg.style.transform = `translateX(${dragX}px)`;
		},
		{ passive: true }
	);

	modal.addEventListener("touchend", () => {
		if (!dragging) return;
		dragging = false;

		if (Math.abs(dragX) > SWIPE_DISTANCE) {
			slideBy(dragX < 0 ? 1 : -1, dragX);
		} else if (dragX !== 0) {
			moveImage(dragX, 0).then(resetImagePosition);
		}
	});

	modal.addEventListener("touchcancel", () => {
		dragging = false;
		resetImagePosition();
	});

	// Slides the current image out and the next (step 1) or previous (step -1) image in.
	// fromX is where a swipe left the image. Without motion, the image just changes.
	async function slideBy(step, fromX = 0) {
		if (sliding || images.length < 2) return;
		sliding = true;

		if (reduceMotion.matches) {
			showImage(currentIndex + step);
		} else {
			const outX = step > 0 ? -window.innerWidth : window.innerWidth;
			await moveImage(fromX, outX);
			showImage(currentIndex + step);
			try {
				await modalImg.decode();
			} catch {
				// Show it anyway if the image cannot be decoded
			}
			await moveImage(-outX, 0);
		}

		resetImagePosition();
		sliding = false;
	}

	function moveImage(fromX, toX) {
		modalImg.style.transform = "";
		return modalImg.animate(
			[{ transform: `translateX(${fromX}px)` }, { transform: `translateX(${toX}px)` }],
			{ duration: SLIDE_MS, easing: "ease-out", fill: "forwards" }
		).finished;
	}

	function resetImagePosition() {
		modalImg.getAnimations().forEach((animation) => animation.cancel());
		modalImg.style.transform = "";
	}

	// Close modal when clicking outside the image and the buttons
	modal.addEventListener("click", (e) => {
		if (e.target === modal) {
			closeModal();
		}
	});

	// Escape closes, arrow keys step between images
	document.addEventListener("keydown", (e) => {
		if (!modal.classList.contains("visible")) return;

		if (e.key === "Escape") {
			closeModal();
		} else if (e.key === "ArrowLeft") {
			slideBy(-1);
		} else if (e.key === "ArrowRight") {
			slideBy(1);
		}
	});

	function openModal(index) {
		const hasSeveral = images.length > 1;
		prevButton.hidden = !hasSeveral;
		nextButton.hidden = !hasSeveral;
		counter.hidden = !hasSeveral;

		showImage(index);

		modal.classList.remove("hidden");
		modal.classList.add("visible");

		// Prevent scrolling on the body while modal is open
		document.body.style.overflow = "hidden";
	}

	// Shows the image at index, wrapping around at both ends
	function showImage(index) {
		if (images.length === 0) return;

		currentIndex = (index + images.length) % images.length;
		const image = images[currentIndex];

		// src is the full-size file. currentSrc would be the small srcset version
		// the browser picked for the thumbnail (WordPress uses sizes="auto").
		modalImg.src = image.src;
		modalImg.alt = image.alt || "Full size image";
		counter.textContent = `${currentIndex + 1} / ${images.length}`;
	}

	function closeModal() {
		dragging = false;
		resetImagePosition();
		modal.classList.remove("visible");
		modal.classList.add("hidden");
		document.body.style.overflow = "";
		modalImg.src = ""; // Clear the image source
	}
}
