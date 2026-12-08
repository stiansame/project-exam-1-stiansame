/**
 * Opens the post images in a modal. With more than one image, the reader can
 * step between them with the ‹ › buttons or the arrow keys without closing the modal.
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

	prevButton.addEventListener("click", () => showImage(currentIndex - 1));
	nextButton.addEventListener("click", () => showImage(currentIndex + 1));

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
			showImage(currentIndex - 1);
		} else if (e.key === "ArrowRight") {
			showImage(currentIndex + 1);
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
		modal.classList.remove("visible");
		modal.classList.add("hidden");
		document.body.style.overflow = "";
		modalImg.src = ""; // Clear the image source
	}
}
