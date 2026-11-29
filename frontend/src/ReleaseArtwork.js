function syncImage(img) {
  if (img) img.toggleAttribute("data-unavailable", img.complete && !img.naturalWidth);
}

function onImageSettled(event) {
  syncImage(event.currentTarget);
}

export default function ReleaseArtwork({ alt = "", ...props }) {
  return <img {...props} alt={alt} ref={syncImage} onLoad={onImageSettled} onError={onImageSettled} />;
}
