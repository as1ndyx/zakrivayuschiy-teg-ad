const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  const heart = card.querySelector(".like-icon");
  const likeButton = card.querySelector(".card__like-button");
  const iconButton = card.querySelector(".card__icon-button");
  const buttonText = likeButton.querySelector(".button__text");
  let textTimer;

  function toggleLike() {
    const isLiked = heart.classList.toggle("is-liked");
    likeButton.setAttribute("aria-pressed", String(isLiked));
    iconButton.setAttribute("aria-pressed", String(isLiked));

    // A quick second click must cancel the previous label update.
    clearTimeout(textTimer);
    textTimer = setTimeout(() => {
      buttonText.textContent = isLiked ? "Unlike" : "Like";
    }, 500);
  }

  iconButton.addEventListener("click", toggleLike);
  likeButton.addEventListener("click", toggleLike);
});
