
(async () => {
  const images = [...document.images]
    .map(img => img.currentSrc || img.src)
    .filter(src => src && !src.startsWith("data:"));

  const uniqueImages = [...new Set(images)];

  console.log(`Found ${uniqueImages.length} images.`);

  for (let i = 0; i < uniqueImages.length; i++) {
    try {
      const response = await fetch(uniqueImages[i]);
      if (!response.ok) throw new Error("Download failed");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `image_${i + 1}.${(
        blob.type.split("/")[1] || "jpg"
      ).replace("jpeg", "jpg")}`;

      document.body.appendChild(a);
      a.click();
      a.remove();

      URL.revokeObjectURL(url);

      console.log(`Downloaded ${i + 1}/${uniqueImages.length}`);
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (err) {
      console.warn("Could not download:", uniqueImages[i], err);
    }
  }

  console.log("Finished!");
})();
